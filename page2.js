/**
 * 페이지 로드 시 실행
 */
scwin.onpageload = function () {
  scwin.loadData(); // 저장된 데이터 불러오기
};

/**
 * [추가] 데이터 저장 로직 (localStorage)
 */
scwin.saveData = function () {
  var data = {
    // 조건 1
    rad_date: rad_date.getValue(),
    cal_start: cal_start.getValue(),
    cal_end: cal_end.getValue(),

    // 조건 2
    sel_org: sel_org.getValue(),
    ccb_region: ccb_region.getValue(),
    sel_region_sub: sel_region_sub.getValue(),
    ccb_branch: ccb_branch.getValue(),
    ibx_office: ibx_office.getValue(),
    ibx_person: ibx_person.getValue(),

    // 조건 3
    ccb_items: ccb_items.getValue(),
    ibx_count: ibx_count.getValue(),
    ibx_amt_start: ibx_amt_start.getValue(),
    ibx_amt_conv: ibx_amt_conv.getValue(),
    rad_keep: rad_keep.getValue(),
    cal_keep_s: cal_keep_s.getValue(),
  };

  // 객체를 JSON 문자열로 변환하여 저장
  localStorage.setItem("ws5_cond_data", JSON.stringify(data));
  console.log("데이터가 저장되었습니다.");
};

/**
 * [추가] 데이터 불러오기 로직 (localStorage)
 */
scwin.loadData = function () {
  var savedData = localStorage.getItem("ws5_cond_data");

  if (savedData) {
    var data = JSON.parse(savedData);

    // 값 세팅
    rad_date.setValue(data.rad_date);
    cal_start.setValue(data.cal_start);
    cal_end.setValue(data.cal_end);

    sel_org.setValue(data.sel_org);
    ccb_region.setValue(data.ccb_region);
    sel_region_sub.setValue(data.sel_region_sub);
    ccb_branch.setValue(data.ccb_branch);
    ibx_office.setValue(data.ibx_office);
    ibx_person.setValue(data.ibx_person);

    ccb_items.setValue(data.ccb_items);
    ibx_count.setValue(data.ibx_count);
    ibx_amt_start.setValue(data.ibx_amt_start);
    ibx_amt_conv.setValue(data.ibx_amt_conv);
    rad_keep.setValue(data.rad_keep);
    cal_keep_s.setValue(data.cal_keep_s);

    // 중요: 값에 따른 UI 보임/숨김 상태 동기화
    scwin.refreshUI();
  }
};

/**
 * [추가] UI 상태 동기화 (현재 값에 따라 input 노출 여부 결정)
 */
scwin.refreshUI = function () {
  // 1. 날짜 제어
  scwin.rad_date_onviewchange({ newValue: rad_date.getValue() });

  // 2. 조직 제어
  scwin.sel_org_onviewchange({ newValue: sel_org.getValue() });

  // 3. 산출항목 제어
  scwin.ccb_items_onviewchange({ newValue: ccb_items.getValue() });

  // 4. 유지기간 내 달력 제어
  scwin.rad_date_manual_logic({ newValue: rad_keep.getValue() });
};

/**
 * "조건입력" 버튼 클릭 이벤트
 */
scwin.btn_apply_onclick = function () {
  // 1. 로컬 스토리지에 저장
  scwin.saveData();

  // 2. 텍스트 결과 조합 (이전 로직 동일)
  var res1 = "날짜: " + rad_date.getText();
  if (rad_date.getValue() === "manual")
    res1 += "(" + cal_start.getValue() + "~" + cal_end.getValue() + ")";

  var res2 = "조직: " + sel_org.getText();
  var orgType = sel_org.getValue();
  if (orgType === "ORG01") res2 += "(" + ccb_region.getText() + ")";
  else if (orgType === "ORG02")
    res2 += "(" + sel_region_sub.getText() + "/" + ccb_branch.getText() + ")";
  else if (orgType === "ORG03") res2 += "(" + ibx_office.getValue() + ")";
  else if (orgType === "ORG04") res2 += "(" + ibx_person.getValue() + ")";

  var res3 = "항목: " + ccb_items.getText();

  // 결과 입력박스에 표시
  ibx_result.setValue(res1 + " | " + res2 + " | " + res3);

  alert("조건이 저장되었습니다.");
};

// --- 기존 이벤트 핸들러 (유지) ---
scwin.rad_date_onviewchange = function (info) {
  if (info.newValue === "manual") grp_date_manual.show("");
  else grp_date_manual.hide();
};

scwin.sel_org_onviewchange = function (info) {
  var val = info.newValue;
  ccb_region.hide();
  sel_region_sub.hide();
  ccb_branch.hide();
  ibx_office.hide();
  ibx_person.hide();
  if (val === "ORG01") ccb_region.show("");
  else if (val === "ORG02") {
    sel_region_sub.show("");
    ccb_branch.show("");
  } else if (val === "ORG03") ibx_office.show("");
  else if (val === "ORG04") ibx_person.show("");
};

scwin.ccb_items_onviewchange = function (info) {
  var val = info.newValue || "";
  var checkedVals = val.split(",");
  ibx_count.setStyle(
    "display",
    checkedVals.includes("item02") ? "inline-block" : "none"
  );
  ibx_amt_start.setStyle(
    "display",
    checkedVals.includes("item03") ? "inline-block" : "none"
  );
  ibx_amt_conv.setStyle(
    "display",
    checkedVals.includes("item04") ? "inline-block" : "none"
  );
  grp_keep_date.setStyle(
    "display",
    checkedVals.includes("item05") ? "block" : "none"
  );
};

scwin.rad_date_manual_logic = function (info) {
  if (info.newValue === "manual") cal_keep_s.show("");
  else cal_keep_s.hide();
};
