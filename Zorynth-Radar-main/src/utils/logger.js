// Custom ANSI terminal color codes
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  dim: "\x1b[2m",
  info: "\x1b[32m",    // Green
  warn: "\x1b[33m",    // Yellow
  error: "\x1b[31m",   // Red
  debug: "\x1b[35m",   // Magenta
  system: "\x1b[36m",  // Cyan
  http: "\x1b[34m",    // Blue
  gray: "\x1b[90m"     // Gray
};

function getTimestamp() {
  return new Date().toISOString();
}

function formatContext(context) {
  return context ? `[${context.toUpperCase()}]` : "";
}

export const logger = {
  info(context, message) {
    const ts = `${colors.gray}[${getTimestamp()}]${colors.reset}`;
    const lvl = `${colors.info}${colors.bright}🟢 INFO ${colors.reset}`;
    const ctx = `${colors.bright}${colors.gray}${formatContext(context)}${colors.reset}`;
    console.log(`${ts} ${lvl} ${ctx} ${message}`);
  },

  warn(context, message) {
    const ts = `${colors.gray}[${getTimestamp()}]${colors.reset}`;
    const lvl = `${colors.warn}${colors.bright}🟡 WARN ${colors.reset}`;
    const ctx = `${colors.bright}${colors.gray}${formatContext(context)}${colors.reset}`;
    console.warn(`${ts} ${lvl} ${ctx} ${message}`);
  },

  error(context, message, err = null) {
    const ts = `${colors.gray}[${getTimestamp()}]${colors.reset}`;
    const lvl = `${colors.error}${colors.bright}🔴 ERROR${colors.reset}`;
    const ctx = `${colors.bright}${colors.gray}${formatContext(context)}${colors.reset}`;
    console.error(`${ts} ${lvl} ${ctx} ${colors.error}${message}${colors.reset}`);
    if (err) {
      if (err.stack) {
        console.error(`${colors.gray}${err.stack}${colors.reset}`);
      } else {
        console.error(`${colors.gray}${JSON.stringify(err, null, 2)}${colors.reset}`);
      }
    }
  },

  debug(context, message) {
    if (process.env.NODE_ENV === "development" || !process.env.NODE_ENV) {
      const ts = `${colors.gray}[${getTimestamp()}]${colors.reset}`;
      const lvl = `${colors.debug}${colors.bright}🟣 DEBUG${colors.reset}`;
      const ctx = `${colors.bright}${colors.gray}${formatContext(context)}${colors.reset}`;
      console.log(`${ts} ${lvl} ${ctx} ${message}`);
    }
  },

  system(context, message) {
    const ts = `${colors.gray}[${getTimestamp()}]${colors.reset}`;
    const lvl = `${colors.system}${colors.bright}🚀 SYSTEM${colors.reset}`;
    const ctx = `${colors.bright}${colors.gray}${formatContext(context)}${colors.reset}`;
    console.log(`${ts} ${lvl} ${ctx} ${colors.system}${colors.bright}${message}${colors.reset}`);
  },

  // HTTP Request middleware logger
  middleware() {
    return (req, res, next) => {
      const start = Date.now();
      res.on("finish", () => {
        const duration = Date.now() - start;
        const status = res.statusCode;
        
        let statusColor = colors.info; // 2xx
        if (status >= 500) statusColor = colors.error; // 5xx
        else if (status >= 400) statusColor = colors.warn; // 4xx
        else if (status >= 300) statusColor = colors.system; // 3xx

        const ts = `${colors.gray}[${getTimestamp()}]${colors.reset}`;
        const lvl = `${colors.http}${colors.bright}⚡ HTTP  ${colors.reset}`;
        const method = `${colors.bright}${req.method}${colors.reset}`;
        const url = `${req.originalUrl || req.url}`;
        const statusFormatted = `${statusColor}${colors.bright}${status}${colors.reset}`;
        const durationFormatted = `${colors.gray}(${duration}ms)${colors.reset}`;

        console.log(`${ts} ${lvl} ${method} ${url} -> ${statusFormatted} ${durationFormatted}`);
      });
      next();
    };
  }
};
