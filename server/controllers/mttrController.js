const Incident = require('../models/Incident');

exports.getMTTRStats = async (req, res) => {
  try {
    const { tenantId } = req.user;
    const { days = 30 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    // Get all resolved incidents in time range
    const resolvedIncidents = await Incident.find({
      tenantId,
      status: 'resolved',
      isDeleted: false,
      resolvedAt: { $gte: startDate }
    }).select('createdAt resolvedAt errorType analysis.severity');

    if (resolvedIncidents.length === 0) {
      return res.json({
        success: true,
        data: {
          averageMTTR: 0,
          fastestResolution: 0,
          slowestResolution: 0,
          totalResolved: 0,
          mttrByErrorType: {},
          mttrBySeverity: {},
          mttrTrend: [],
          improvement: 0
        }
      });
    }

    // Calculate MTTR for each incident (in minutes)
    const mttrValues = resolvedIncidents.map(inc => {
      const mttr = (new Date(inc.resolvedAt) - new Date(inc.createdAt)) / 60000;
      return {
        mttr: Math.round(mttr),
        errorType: inc.errorType,
        severity: inc.analysis?.severity || 'unknown',
        date: inc.resolvedAt
      };
    });

    // Average MTTR
    const averageMTTR = Math.round(
      mttrValues.reduce((sum, v) => sum + v.mttr, 0) / mttrValues.length
    );

    // Fastest and slowest
    const fastestResolution = Math.min(...mttrValues.map(v => v.mttr));
    const slowestResolution = Math.max(...mttrValues.map(v => v.mttr));

    // MTTR by error type
    const mttrByErrorType = {};
    mttrValues.forEach(({ mttr, errorType }) => {
      if (!mttrByErrorType[errorType]) {
        mttrByErrorType[errorType] = { total: 0, count: 0 };
      }
      mttrByErrorType[errorType].total += mttr;
      mttrByErrorType[errorType].count += 1;
    });

    Object.keys(mttrByErrorType).forEach(type => {
      mttrByErrorType[type] = Math.round(
        mttrByErrorType[type].total / mttrByErrorType[type].count
      );
    });

    // MTTR by severity
    const mttrBySeverity = {};
    mttrValues.forEach(({ mttr, severity }) => {
      if (!mttrBySeverity[severity]) {
        mttrBySeverity[severity] = { total: 0, count: 0 };
      }
      mttrBySeverity[severity].total += mttr;
      mttrBySeverity[severity].count += 1;
    });

    Object.keys(mttrBySeverity).forEach(sev => {
      mttrBySeverity[sev] = Math.round(
        mttrBySeverity[sev].total / mttrBySeverity[sev].count
      );
    });

    // MTTR trend (daily averages)
    const mttrByDay = {};
    mttrValues.forEach(({ mttr, date }) => {
      const day = new Date(date).toISOString().split('T')[0];
      if (!mttrByDay[day]) {
        mttrByDay[day] = { total: 0, count: 0 };
      }
      mttrByDay[day].total += mttr;
      mttrByDay[day].count += 1;
    });

    const mttrTrend = Object.entries(mttrByDay)
      .map(([date, { total, count }]) => ({
        date,
        avgMTTR: Math.round(total / count)
      }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    // Calculate improvement (first half vs second half)
    let improvement = 0;
    if (mttrTrend.length >= 2) {
      const mid = Math.floor(mttrTrend.length / 2);
      const firstHalfAvg = mttrTrend.slice(0, mid)
        .reduce((sum, v) => sum + v.avgMTTR, 0) / mid;
      const secondHalfAvg = mttrTrend.slice(mid)
        .reduce((sum, v) => sum + v.avgMTTR, 0) / (mttrTrend.length - mid);

      improvement = firstHalfAvg > 0
        ? Math.round(((firstHalfAvg - secondHalfAvg) / firstHalfAvg) * 100)
        : 0;
    }

    res.json({
      success: true,
      data: {
        averageMTTR,
        fastestResolution,
        slowestResolution,
        totalResolved: resolvedIncidents.length,
        mttrByErrorType,
        mttrBySeverity,
        mttrTrend,
        improvement,
        unit: 'minutes'
      }
    });

  } catch (error) {
    console.error('MTTR stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to calculate MTTR stats'
    });
  }
};