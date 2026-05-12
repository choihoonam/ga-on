/* ================= 조건1 ================= */
function onDateTypeChange() {
  grpDateCustom.setVisible(rdDateType.getValue() === "CUSTOM");
}

/* ================= 조건2 ================= */
function onOrgTypeChange() {
  ccArea.setVisible(false);
  grpBranch.setVisible(false);
  inpOffice.setVisible(false);
  inpPerson.setVisible(false);

  switch (selOrgType.getValue()) {
    case "AREA":
      ccArea.setVisible(true);
      break;
    case "BRANCH":
      grpBranch.setVisible(true);
      break;
    case "OFFICE":
      inpOffice.setVisible(true);
      break;
    case "PERSON":
      inpPerson.setVisible(true);
      break;
  }
}

/* ================= 조건3 ================= */
function onCalcItemChange() {
  var items = ccCalcItem.getValue() || [];

  inpCount.setVisible(items.indexOf("COUNT") > -1);
  inpMonthAmount.setVisible(items.indexOf("MONTH_START") > -1);
  inpConvertAmount.setVisible(items.indexOf("CONVERT") > -1);

  grpKeep.setVisible(items.indexOf("KEEP") > -1);
  grpPay.setVisible(items.indexOf("PAY") > -1);
}

function onKeepDateChange() {
  grpKeepCustom.setVisible(rdKeepDate.getValue() === "CUSTOM");
}

function onPayDateChange() {
  grpPayCustom.setVisible(rdPayDate.getValue() === "CUSTOM");
}

/* ================= 조건입력 ================= */
function applyCondition() {
  var result = [];

  // 조건1
  result.push("날짜: " + rdDateType.getLabel());

  // 조건2
  result.push("조직: " + selOrgType.getLabel());

  // 조건3
  result.push("산출항목: " + ccCalcItem.getLabel());

  inpConditionResult.setValue(result.join("\n"));
}
