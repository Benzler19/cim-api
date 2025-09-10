module.exports.secret_key = "KERP KIS";
module.exports.maxAge = 3 * 24 * 60 * 60;
// module.exports.epmloyee_status = {
//   PROBATION: 0,
//   THROUGH_WORK: 1,
//   RESIGN: 2,
//   BACK_TO_WORK: 3,
// };
module.exports.epmloyee_status = {
  PROBATION: 1,
  NORMAL: 2,
  RESIGN: 3,
  EXTEND_THE_PROBATIONARY_PERIOD: 4,
  NOT_PASS_PROBATION: 5,
};
module.exports.employee_status = {
  PROBATION: 1,
  NORMAL: 2,
  RESIGN: 3,
  EXTEND_THE_PROBATIONARY_PERIOD: 4,
  NOT_PASS_PROBATION: 5,
};
module.exports.employee_type = {
  MONTH: 10,
  DAY: 20,
};
