
/* =================================
   2027 말씀과 동행
   제10강 JavaScript 목록 자동 출력
   제11강 통독 완료 및 기록 저장
   제12강 STEP 7
   12-7-04까지 수정 반영
   ================================= */

console.log("성경통독 앱 시작");


/* =================================
   제10강 STEP 1. DOM 요소 선택
   ================================= */

const readingTitle = document.getElementById("readingTitle");

const readingList = document.getElementById("readingList");

const monthButtons = document.querySelectorAll(".month-btn");

const progressPercent = document.getElementById("progressPercent");

const progressBar = document.getElementById("progressBar");

const totalDays = document.getElementById("totalDays");

const completedDays = document.getElementById("completedDays");

const remainingDays = document.getElementById("remainingDays");


/* =================================
   12-6-02. 백업 관련 DOM 요소 선택
   ================================= */

const backupBtn = document.getElementById("backupBtn");

const recordMessage = document.getElementById("recordMessage");


/* =================================
   12-7-01. 복원 관련 DOM 요소 선택
   ================================= */

const restoreBtn = document.getElementById("restoreBtn");

const restoreFile = document.getElementById("restoreFile");


/* =================================
   제11강 STEP 8. 묵상 관련 DOM 요소
   ================================= */

const memoDate = document.getElementById("memoDate");

const memoText = document.getElementById("memoText");

const saveMemoBtn = document.getElementById("saveMemoBtn");

const memoMessage = document.getElementById("memoMessage");


/* =================================
   제10강 STEP 2. 월별 제목 변경
   ================================= */

function changeMonth(month) {

    readingTitle.textContent =
        "2027년 " + month + "월 성경통독";

}


/* 진행률 변경 함수 */

function updateProgress(percent) {

    progressPercent.textContent =
        percent.toFixed(1) + "%";

    progressBar.value = percent;

}


/* =================================
   제11강 STEP 3. 완료 일수 자동 계산
   ================================= */

function updateCompletedDays() {

    const completedCount = bibleData.filter(item =>

        item.completed === true

    ).length;

    completedDays.textContent = completedCount;

}


/* =================================
   제11강 STEP 4. 진행률 자동 계산
   ================================= */

function calculateProgress() {

    const totalCount = bibleData.length;

    const completedCount = bibleData.filter(item =>

        item.completed === true

    ).length;

    const percent = totalCount === 0
        ? 0
        : (completedCount / totalCount) * 100;

    updateProgress(percent);

}


/* =================================
   제11강 STEP 5. 남은 일수 자동 계산
   ================================= */

function updateRemainingDays() {

    const totalCount = bibleData.length;

    const completedCount = bibleData.filter(item =>

        item.completed === true

    ).length;

    const remainingCount = totalCount - completedCount;

    totalDays.textContent = totalCount;

    remainingDays.textContent = remainingCount;

}


/* =================================
   제11강 STEP 7. 통독 기록 저장
   ================================= */

function saveReadingData() {

    const completedDates = bibleData.filter(item =>

        item.completed === true

    ).map(item => item.date);


    localStorage.setItem(

        "bibleCompleted2027",

        JSON.stringify(completedDates)

    );

    console.log("통독 기록 저장 완료");

}


/* 통독 기록 불러오기 */

function loadReadingData() {

    const savedData = localStorage.getItem(

        "bibleCompleted2027"

    );


    if (savedData !== null) {

        const completedDates = JSON.parse(savedData);

        bibleData.forEach(item => {

            item.completed =
                completedDates.includes(item.date);

        });

        console.log("통독 기록 불러오기 완료");

    }

}


/* =================================
   제11강 STEP 8. 묵상 기록 저장
   ================================= */

function saveMemo() {

    const date = memoDate.value;

    const text = memoText.value.trim();


    /* 날짜 확인 */

    if (!date || !memoDate.checkValidity()) {

        memoMessage.textContent =
            "2027년 묵상 날짜를 선택해 주세요.";

        return;

    }


    /* 묵상 내용 확인 */

    if (text === "") {

        memoMessage.textContent =
            "묵상 내용을 입력해 주세요.";

        return;

    }


    /* 날짜별 묵상 기록 저장 */

    localStorage.setItem(

        "bibleMemo_" + date,

        text

    );


    memoMessage.textContent =
        "묵상 기록이 저장되었습니다.";

    console.log("묵상 기록 저장:", date);

}


/* 날짜별 묵상 기록 불러오기 */

function loadMemo() {

    const date = memoDate.value;

    const savedMemo = localStorage.getItem(

        "bibleMemo_" + date

    );


    if (savedMemo !== null) {

        memoText.value = savedMemo;

        memoMessage.textContent =
            "저장된 묵상 기록입니다.";

    } else {

        memoText.value = "";

        memoMessage.textContent = "";

    }

}


/* 묵상 저장 버튼 클릭 이벤트 */

saveMemoBtn.addEventListener("click", function () {

    saveMemo();

});


/* 묵상 날짜 변경 이벤트 */

memoDate.addEventListener("change", function () {

    loadMemo();

});


/* =================================
   제10강 STEP 3. 월별 데이터 추출
   ================================= */

function getMonthlyData(month) {

    return bibleData.filter(item =>

        Number(item.date.slice(5, 7)) === month

    );

}


/* =================================
   제10강 STEP 4. 날짜 표시 형식
   ================================= */

function formatDate(date) {

    const month = Number(date.slice(5, 7));

    const day = Number(date.slice(8, 10));

    return month + "월 " + day + "일";

}


/* =================================
   제10강 STEP 4. 통독 목록 자동 출력
   ================================= */

function renderReadingList(month) {

    const data = getMonthlyData(month);

    readingList.innerHTML = "";

    changeMonth(month);


    /* 데이터가 없는 경우 */

    if (data.length === 0) {

        const message = document.createElement("li");

        message.textContent =
            "등록된 통독 일정이 없습니다.";

        readingList.appendChild(message);

        return;

    }


    /* 데이터 반복 출력 */

    data.forEach(item => {


        /* 1. 하루 통독 항목 */

        const li = document.createElement("li");

        li.className = "reading-item";

        li.classList.toggle("completed", item.completed);


        /* 2. 성경 정보 영역 */

        const info = document.createElement("div");

        info.className = "reading-info";


        /* 3. 통독 날짜 */

        const dateText = document.createElement("p");

        dateText.className = "reading-date";

        dateText.textContent = formatDate(item.date);

        /* =================================
           12-8-04-E (4). 통독 날짜 클릭 연동
           ================================= */

        dateText.style.cursor = "pointer";

        dateText.addEventListener("click", function () {

        syncMemoDate(item.date);

        });

        /* 4. 성경 이름 및 읽기 분량 */

        const bookText = document.createElement("p");

        bookText.className = "reading-book";

        bookText.textContent =
            item.book + " " + item.chapters;


        /* 5. 통독 정보 결합 */

        info.appendChild(dateText);

        info.appendChild(bookText);


        /* 6. 체크박스 영역 */

        const checkArea = document.createElement("div");

        checkArea.className = "reading-check";


        /* 7. 완료 체크박스 */

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.id = "day-" + item.date;

        checkbox.checked = item.completed;


        /* =================================
           제11강 STEP 1~7
           체크박스 이벤트
           ================================= */

        checkbox.addEventListener("change", function () {


            /* 완료 데이터 변경 */

            item.completed = checkbox.checked;

            /* 12-8-04-E (5). 통독 완료 시 묵상 날짜 연동 */

            if (item.completed) {

             syncMemoDate(item.date);

        }
            /* 완료 일수 계산 */

            updateCompletedDays();


            /* 진행률 계산 */

            calculateProgress();


            /* 남은 일수 계산 */

            updateRemainingDays();


            /* 완료 항목 디자인 변경 */

            li.classList.toggle(
                "completed",
                item.completed
            );


            /* 통독 기록 저장 */

            saveReadingData();


            /* 변경 결과 확인 */

            console.log("통독 날짜:", item.date);

            console.log(
                "통독 성경:",
                item.book,
                item.chapters
            );

            console.log("완료 상태:", item.completed);


            if (item.completed) {

                console.log("성경통독을 완료했습니다.");

            } else {

                console.log("성경통독 완료를 취소했습니다.");

            }

        });


        /* 8. 완료 글씨 */

        const label = document.createElement("label");

        label.htmlFor = checkbox.id;

        label.textContent = "완료";


        /* 9. 체크박스와 글씨 결합 */

        checkArea.appendChild(checkbox);

        checkArea.appendChild(label);


        /* 10. 하루 통독 항목 완성 */

        li.appendChild(info);

        li.appendChild(checkArea);


        /* 11. 전체 목록에 추가 */

        readingList.appendChild(li);

    });

}


/* =================================
   제10강 STEP 5. 월별 버튼 클릭 이벤트
   ================================= */

monthButtons.forEach(button => {

    button.addEventListener("click", function () {

        const month = Number(button.dataset.month);

        setActiveMonth(month);

        renderReadingList(month);

        console.log("선택한 월:", month);

    });

});


/* =================================
   제10강 STEP 6~7. active 클래스 관리
   ================================= */

function setActiveMonth(month) {

    monthButtons.forEach(button => {

        const buttonMonth = Number(button.dataset.month);

        if (buttonMonth === month) {

            button.classList.add("active");

        } else {

            button.classList.remove("active");

        }

    });

}


/* =================================
   12-6-03. 백업 데이터 생성 함수
   ================================= */

function createBackupData() {

    /* 통독 완료 날짜 수집 */

    const completedDates = bibleData.filter(item =>

        item.completed === true

    ).map(item => item.date);


    /* 묵상 기록 수집 */

    const memos = [];

    bibleData.forEach(item => {

        const memo = localStorage.getItem(

            "bibleMemo_" + item.date

        );


        if (memo !== null) {

            memos.push({

                date: item.date,

                text: memo

            });

        }

    });


    /* 백업 데이터 완성 */

    return {

        year: 2027,

        version: 1,

        backupDate: new Date().toISOString(),

        completedDates: completedDates,

        memos: memos

    };

}


/* =================================
   12-6-04. 백업 파일 다운로드 함수
   ================================= */

function downloadBackup() {

    try {

        const backupData = createBackupData();


        /* JSON 문자열 변환 */

        const jsonData = JSON.stringify(
            backupData, null, 2
        );


        /* 백업 파일 생성 */

        const blob = new Blob(

            [jsonData],

            { type: "application/json" }

        );


        /* 다운로드 주소 생성 */

        const url = URL.createObjectURL(blob);


        /* 다운로드 링크 생성 */

        const link = document.createElement("a");

        link.href = url;

        link.download =
            "2027-bible-backup-" +
            backupData.backupDate.slice(0, 10) +
            ".json";


        /* 파일 다운로드 */

        document.body.appendChild(link);

        link.click();

        link.remove();


        /* 임시 주소 해제 */

        setTimeout(function () {

            URL.revokeObjectURL(url);

        }, 1000);


        recordMessage.textContent =
            "백업 파일 다운로드를 시작했습니다.";


    } catch (error) {

        recordMessage.textContent =
            "백업에 실패했습니다.";

        console.error(error);

    }

}


/* =================================
   12-6-05. 백업 버튼 클릭 이벤트
   ================================= */

backupBtn.addEventListener("click", function () {

    downloadBackup();

});


/* =================================
   12-7-02. 백업 파일 선택 이벤트
   ================================= */

restoreBtn.addEventListener("click", function () {

    restoreFile.click();

});


/* =================================
   12-7-03. 백업 데이터 검증 함수
   ================================= */

function validateBackupData(data) {

    /* 백업 파일 기본 구조 확인 */

    if (!data ||

        data.year !== 2027 ||

        data.version !== 1 ||

        !Array.isArray(data.completedDates) ||

        !Array.isArray(data.memos)) {

        return false;

    }


    /* 실제 통독 날짜 확인 */

    const validDates = bibleData.map(item => item.date);


    const validCompleted = data.completedDates.every(date =>

        validDates.includes(date)

    );


    /* 묵상 기록 확인 */

    const validMemos = data.memos.every(memo =>

        memo &&
        validDates.includes(memo.date) &&
        typeof memo.text === "string"

    );


    return validCompleted && validMemos;

}


/* =================================
   12-7-04. 통독 및 묵상 기록 복원
   복원 함수 위치 오류 수정 완료
   ================================= */

function restoreBackupData(backupData) {


    /* 1. 통독 완료 기록 복원 */

    bibleData.forEach(item => {

        if (backupData.completedDates.includes(item.date)) {

            item.completed = true;

        }

    });


    /* 2. 통독 기록 저장 */

    saveReadingData();


    /* 3. 묵상 기록 복원 */

    backupData.memos.forEach(memo => {

        const key = "bibleMemo_" + memo.date;

        if (localStorage.getItem(key) === null) {

            localStorage.setItem(key, memo.text);

        }

    });


    console.log("통독 및 묵상 기록 복원 완료");

}


/* =================================
   12-7-03. 백업 파일 읽기 이벤트
   12-7-04. 데이터 복원 실행 연결
   ================================= */

restoreFile.addEventListener("change", async function () {

    const file = restoreFile.files[0];

    if (!file) {

        return;

    }


    try {

        /* 파일 내용 읽기 */

        const text = await file.text();


        /* JSON 객체 변환 */

        const backupData = JSON.parse(text);


        /* 백업 데이터 검증 */

        if (!validateBackupData(backupData)) {

            throw new Error(
                "올바른 성경통독 백업 파일이 아닙니다."
            );

        }


        /* 12-7-04. 데이터 복원 실행 */

        if (!confirm("백업 기록을 불러오시겠습니까?")) {

            recordMessage.textContent =
                "복원이 취소되었습니다.";

            return;

        }


        restoreBackupData(backupData);

/* =================================
   12-7-05. 복원 후 화면 업데이트
   ================================= */

/* 현재 선택된 월 확인 */

const activeButton =
    document.querySelector(".month-btn.active");

const currentMonth = activeButton
    ? Number(activeButton.dataset.month)
    : 1;


/* 통독 목록 다시 출력 */

renderReadingList(currentMonth);


/* 통독 현황 다시 계산 */

updateCompletedDays();

calculateProgress();

updateRemainingDays();


/* 묵상 기록 다시 불러오기 */

const savedMemo = localStorage.getItem(
    "bibleMemo_" + memoDate.value
);

if (memoText.value.trim() === "" ||
    memoText.value === savedMemo) {

    loadMemo();

} else {

    memoMessage.textContent =
        "작성 중인 묵상 내용을 유지했습니다.";

}
        recordMessage.textContent =
            "통독 및 묵상 기록이 복원되었습니다.";


        console.log(
            "백업 완료 일수:",
            backupData.completedDates.length
        );

        console.log(
            "백업 묵상 개수:",
            backupData.memos.length
        );


    } catch (error) {

        recordMessage.textContent =
            "백업 파일 처리 중 오류가 발생했습니다.";

        console.error(error);


    } finally {

        restoreFile.value = "";

    }

});


/* =================================
   기본 화면 실행
   ================================= */

/* 1. 저장된 통독 기록 먼저 불러오기 */

loadReadingData();


/* 2. 기본 선택 월 설정 */

setActiveMonth(1);


/* 3. 기본 통독 일정 출력 */

renderReadingList(1);


/* 4. 기본 통독 현황 표시 */

updateCompletedDays();

calculateProgress();

updateRemainingDays();


/* 5. 묵상 기록 초기 불러오기 */

loadMemo();


/* 6. 최종 실행 결과 확인 */

console.log("전체 데이터 개수:", bibleData.length);

console.log("월별 버튼 개수:", monthButtons.length);

console.log("1월 통독 일수:", getMonthlyData(1).length);

console.log("화면에 출력된 항목:", readingList.children.length);

console.log("초기 화면 설정 완료");


/* =================================
   12-8-04-E (1). 묵상 날짜 자동 연동
   ================================= */

function syncMemoDate(date) {

    /* 1. 2027년 통독 날짜인지 확인 */

    const validDate = bibleData.some(item =>
        item.date === date
    );

    if (!validDate) {
        return false;
    }


    /* 2. 현재 묵상 날짜 확인 */

    const currentDate = memoDate.value;

    if (currentDate === date) {
        return true;
    }


    /* 3. 기존에 저장된 묵상 내용 확인 */

    const savedMemo =
        localStorage.getItem("bibleMemo_" + currentDate) || "";


    /* 4. 저장하지 않은 묵상 내용 보호 */

    if (memoText.value !== savedMemo) {

        const confirmed = confirm(
            "저장하지 않은 묵상 내용이 있습니다.\n"
            + "저장하지 않고 날짜를 변경하시겠습니까?"
        );

        if (!confirmed) {
            return false;
        }

    }


    /* 5. 묵상 날짜 변경 */

    memoDate.value = date;


    /* 6. 선택한 날짜의 기존 묵상 불러오기 */

    loadMemo();

    return true;

}


/* =================================
   12-8-04-E (3-4). 오늘 날짜 가져오기
   ================================= */

function getTodayDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return year + "-" + month + "-" + day;

}


/* =================================
   12-8-04-E (2). 앱 실행 시 묵상 날짜 설정
   ================================= */

const initialMemoDate = getTodayDate();

syncMemoDate(initialMemoDate);


/* =================================
   12-8-04-E (3-2). 오늘의 통독 일정 연동
   ================================= */

function goToReadingDate(date) {

    /* 1. 해당 날짜의 통독 일정 찾기 */

    const reading = bibleData.find(item =>
        item.date === date
    );

    if (!reading) {

        alert("2027년 통독 기간에 해당하지 않습니다.");

        return;

    }


    /* 2. 묵상 날짜 자동 연동 */

    syncMemoDate(date);


    /* 3. 해당 월 선택 */

    const month = Number(date.slice(5, 7));

    setActiveMonth(month);

    renderReadingList(month);


    /* 4. 해당 날짜로 화면 이동 */

    const checkbox =
        document.getElementById("day-" + date);

    if (checkbox) {

        checkbox.closest(".reading-item").scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

    }

}


/* 5. 오늘의 통독 일정 버튼 연결 */

const todayBtn = document.getElementById("todayBtn");

todayBtn.addEventListener("click", function () {

    goToReadingDate(getTodayDate());

});


/* =================================
   12-8-04-E (6-3-5).
   묵상 날짜 연동 함수 정리 완료
   ================================= */

console.log("묵상 날짜 연동 기능 설정 완료");

/* =================================
   12-9-04. 통독 현황 공유 메시지 생성
   ================================= */

function createReadingShareMessage() {

    /* 1. 성명 및 소속 구역 가져오기 */

    const name =
        document.getElementById("shareName").value.trim();

    const group =
        document.getElementById("shareGroup").value.trim();


    /* 2. 전체 통독 현황 계산 */

    const totalCount = bibleData.length;

    const completedCount = bibleData.filter(item =>
        item.completed === true
    ).length;

    const remainingCount = totalCount - completedCount;

    const percent = totalCount === 0
        ? "0.0"
        : ((completedCount / totalCount) * 100).toFixed(1);


    /* 3. 현재 선택한 월 확인 */

    const activeButton =
        document.querySelector(".month-btn.active");

    const month = activeButton
        ? Number(activeButton.dataset.month)
        : 1;


    /* 4. 선택한 월의 통독 현황 계산 */

    const monthlyData = getMonthlyData(month);

    const monthlyCompleted = monthlyData.filter(item =>
        item.completed === true
    ).length;


    /* 5. 공유 기준 날짜 */

    const today = getTodayDate();


    /* 6. 공유할 메시지 만들기 */

    const message = [

        "2027 말씀과 동행",

        "나의 성경통독 현황",

        "",

        "성명: " + (name || "미입력"),

        "소속: " + (group || "미입력"),

        "기준일: " + today,

        "",

        "전체 통독 일수: " + totalCount + "일",

        "완료 일수: " + completedCount + "일",

        "남은 일수: " + remainingCount + "일",

        "전체 진행률: " + percent + "%",

        "",

        month + "월 통독 현황: "
            + monthlyData.length + "일 중 "
            + monthlyCompleted + "일 완료",

        "",

        "하루하루 말씀과 함께 걸어갑니다.",

        "영신교회 · 주의 나라 지금 여기에!"

    ].join("\n");


    return message;

}

/* =================================
   12-9-05. 통독 현황 공유 및 복사
   ================================= */

/* 1. HTML 요소 선택 */

const shareReadingBtn =
    document.getElementById("shareReadingBtn");

const copyReadingBtn =
    document.getElementById("copyReadingBtn");

const readingShareMessage =
    document.getElementById("readingShareMessage");


/* 2. 통독 현황 복사 함수 */

async function copyReadingStatus() {

    const message = createReadingShareMessage();

    try {

        await navigator.clipboard.writeText(message);

        readingShareMessage.textContent =
            "통독 현황이 복사되었습니다. 카카오톡이나 문자에 붙여넣어 주세요.";

    } catch (error) {

        readingShareMessage.textContent =
            "복사가 제한되었습니다. 아래 메시지를 직접 복사해 주세요.";

        /* 직접 복사할 수 있는 입력창 제공 */

        const manualCopy = document.createElement("textarea");

        manualCopy.value = message;

        manualCopy.readOnly = true;

        manualCopy.rows = 12;

        manualCopy.style.width = "100%";

        readingShareMessage.replaceChildren(
            document.createTextNode(
                "아래 메시지를 직접 복사해 주세요."
            ),
            manualCopy
        );

        manualCopy.focus();

        manualCopy.select();

    }

}


/* 3. 통독 현황 공유 함수 */

async function shareReadingStatus() {

    const message = createReadingShareMessage();

    /* 스마트폰 공유 기능 지원 여부 확인 */

    if (navigator.share) {

        try {

            await navigator.share({

                title: "2027 말씀과 동행",

                text: message

            });

            readingShareMessage.textContent =
                "공유 처리 완료. 전송 여부는 선택한 앱에서 확인해 주세요.";

        } catch (error) {

            if (error.name === "AbortError") {

                readingShareMessage.textContent =
                    "공유가 취소되었거나 공유할 앱이 없습니다.";

            } else {

                readingShareMessage.textContent =
                    "공유할 수 없습니다. 통독 현황 복사 버튼을 이용해 주세요.";

            }

        }

    } else {

        await copyReadingStatus();

    }

}


/* 4. 통독 현황 보내기 버튼 연결 */

shareReadingBtn.addEventListener("click", function () {

    shareReadingStatus();

});


/* 5. 통독 현황 복사 버튼 연결 */

copyReadingBtn.addEventListener("click", function () {

    copyReadingStatus();

});


console.log("통독 현황 공유 기능 설정 완료");