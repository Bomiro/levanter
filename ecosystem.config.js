module.exports = {
  apps: [{
    name: "levanter",
    script: "index.js",
    cwd: "/home/aminex/neo",
    node_args: "--optimize-for-size --max-old-space-size=100",
    env: {
      PATH: "/home/aminex/neo/bin:/usr/local/bin:/usr/bin:/bin",
      NO_PLUGINS: "1",
      VPS: "true",
      SUDO: "212646480851",
      PUBLIC: "false",
      DEBUG_RESTART: "true"
    },
    max_memory_restart: "230M",
    autorestart: true,
    max_restarts: 20,
    restart_delay: 5000,
    exp_backoff_restart_delay: 100,
    error_file: "/home/aminex/neo/pm2-error.log",
    out_file: "/home/aminex/neo/pm2-out.log",
    merge_logs: true,
    time: true
  }]
};
