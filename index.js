const moment = require('moment-timezone')

const log = (logDetails, startTimestamp = undefined) => {
  if (process.env.NODE_ENV !== 'test') {
    const logTime = moment()

    const duration = startTimestamp
      ? logTime.format('x') - startTimestamp.format('x')
      : undefined

    const details = typeof logDetails === 'object'
      ? logDetails
      : { message: logDetails }

    console.log(JSON.stringify({
      environment: process.env.NODE_ENV ?? 'production',
      app: process.env.APP ?? 'unknown',
      timestamp: logTime,
      details,
      duration,
    }))
  }
}

module.exports = log
