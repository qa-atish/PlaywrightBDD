module.exports = {
  default: {
    require: ["./steps/**/*.ts"],
    format: ["progress", "json:reports/cucumber-report.json"],
    paths: ["./features/**/*.feature"],
    requireModule: ["ts-node/register"],
    publishQuiet: true,
    timeout: 60 * 1000
  }
};
