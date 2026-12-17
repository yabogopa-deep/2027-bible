
/* =================================
   2027 말씀과 동행
   제12강 성경통독 일정 데이터
   12-8-03 최종 검수 코드 반영
   ================================= */


/* =================================
   제12강 STEP 2. 성경 66권 데이터 구성
   ================================= */

const bibleBookList = [

    /* 구약성경 39권 */

    ["창세기", 50],
    ["출애굽기", 40],
    ["레위기", 27],
    ["민수기", 36],
    ["신명기", 34],

    ["여호수아", 24],
    ["사사기", 21],
    ["룻기", 4],
    ["사무엘상", 31],
    ["사무엘하", 24],
    ["열왕기상", 22],
    ["열왕기하", 25],
    ["역대상", 29],
    ["역대하", 36],
    ["에스라", 10],
    ["느헤미야", 13],
    ["에스더", 10],

    ["욥기", 42],
    ["시편", 150],
    ["잠언", 31],
    ["전도서", 12],
    ["아가", 8],

    ["이사야", 66],
    ["예레미야", 52],
    ["예레미야애가", 5],
    ["에스겔", 48],
    ["다니엘", 12],

    ["호세아", 14],
    ["요엘", 3],
    ["아모스", 9],
    ["오바댜", 1],
    ["요나", 4],
    ["미가", 7],
    ["나훔", 3],
    ["하박국", 3],
    ["스바냐", 3],
    ["학개", 2],
    ["스가랴", 14],
    ["말라기", 4],


    /* 신약성경 27권 */

    ["마태복음", 28],
    ["마가복음", 16],
    ["누가복음", 24],
    ["요한복음", 21],

    ["사도행전", 28],

    ["로마서", 16],
    ["고린도전서", 16],
    ["고린도후서", 13],
    ["갈라디아서", 6],
    ["에베소서", 6],
    ["빌립보서", 4],
    ["골로새서", 4],
    ["데살로니가전서", 5],
    ["데살로니가후서", 3],
    ["디모데전서", 6],
    ["디모데후서", 4],
    ["디도서", 3],
    ["빌레몬서", 1],

    ["히브리서", 13],
    ["야고보서", 5],
    ["베드로전서", 5],
    ["베드로후서", 3],
    ["요한일서", 5],
    ["요한이서", 1],
    ["요한삼서", 1],
    ["유다서", 1],

    ["요한계시록", 22]

];


/* 성경 전체 권 수 확인 */

console.log("성경 전체 권 수:", bibleBookList.length);


/* 성경 전체 장 수 계산 */

let totalChapters = 0;

bibleBookList.forEach(book => {

    totalChapters += book[1];

});

console.log("성경 전체 장 수:", totalChapters);


/* =================================
   제12강 STEP 3. 전체 장 데이터 생성
   ================================= */

const allChapters = [];

bibleBookList.forEach(book => {

    const bookName = book[0];

    const chapterCount = book[1];


    for (let chapter = 1;
         chapter <= chapterCount;
         chapter++) {

        allChapters.push({

            book: bookName,

            chapter: chapter

        });

    }

});

console.log("생성된 전체 장 수:", allChapters.length);


/* =================================
   제12강 STEP 3. 365일 통독 분량 배분
   ================================= */

const readingDays = 365;

const dailyReadings = [];


for (let day = 0; day < readingDays; day++) {

    const start = Math.floor(

        day * allChapters.length / readingDays

    );


    const end = Math.floor(

        (day + 1) * allChapters.length / readingDays

    );


    const chapters = allChapters.slice(start, end);


    dailyReadings.push(chapters);

}


console.log("전체 통독 일정:", dailyReadings.length);

console.log("첫날 통독 분량:", dailyReadings[0]);

console.log("마지막 날 통독 분량:", dailyReadings[364]);


/* =================================
   제12강 STEP 4. 성경 장절 표시 변환
   ================================= */

function formatChapters(chapters) {

    const groups = [];


    chapters.forEach(item => {

        const last = groups[groups.length - 1];


        if (last && last.book === item.book) {

            last.end = item.chapter;

        } else {

            groups.push({

                book: item.book,

                start: item.chapter,

                end: item.chapter

            });

        }

    });


    return groups.map((group, index) => {

        const range = group.start === group.end

            ? group.start + "장"

            : group.start + "~" + group.end + "장";


        return index === 0

            ? range

            : group.book + " " + range;

    }).join(" / ");

}


/* =================================
   제12강 STEP 4. 365일 통독 일정 생성
   ================================= */

const bibleData = dailyReadings.map((chapters, index) => {

    const date = new Date(

        Date.UTC(2027, 0, index + 1)

    );


    return {

        date: date.toISOString().slice(0, 10),

        book: chapters[0].book,

        chapters: formatChapters(chapters),

        completed: false,

        memo: ""

    };

});


/* =================================
   12-8-03. 365일 데이터 최종 검수
   ================================= */


/* 1. 전체 통독 일수 확인 */

console.log("전체 통독 일수:", bibleData.length);


/* 2. 중복 없는 날짜 확인 */

const uniqueDates = new Set(

    bibleData.map(item => item.date)

);

console.log("중복 없는 날짜:", uniqueDates.size);


/* 3. 하루 3장 및 4장 통독 일수 */

const threeChapterDays = dailyReadings.filter(item =>

    item.length === 3

).length;


const fourChapterDays = dailyReadings.filter(item =>

    item.length === 4

).length;


console.log("하루 3장 통독 일수:", threeChapterDays);

console.log("하루 4장 통독 일수:", fourChapterDays);


/* 4. 실제 배분된 전체 장 수 */

const finalChapters = dailyReadings.flat();

console.log("배분된 전체 장 수:", finalChapters.length);


/* 5. 성경 순서 및 누락 검수 */

const chapterCheck = (

    finalChapters.length === allChapters.length &&

    finalChapters.every((item, index) =>

        item.book === allChapters[index].book &&

        item.chapter === allChapters[index].chapter

    )

);

console.log("성경 순서 및 누락 검수:", chapterCheck);


/* 6. 날짜 연속성 검수 */

const dateCheck = (

    bibleData.length === 365 &&

    bibleData.every((item, index) =>

        item.date === new Date(

            Date.UTC(2027, 0, index + 1)

        ).toISOString().slice(0, 10)

    )

);

console.log("날짜 연속성 검수:", dateCheck);


/* 7. 첫날 및 마지막 날 확인 */

console.log("첫날:", bibleData[0]);

console.log("마지막 날:", bibleData[364]);


/* 8. 월별 통독 일수 확인 */

for (let month = 1; month <= 12; month++) {

    const monthlyData = bibleData.filter(item =>

        Number(item.date.slice(5, 7)) === month

    );


    console.log(

        month + "월 통독 일수:",

        monthlyData.length

    );

}


/* 9. 통독 데이터 최종 검사 */

const finalCheck = (

    bibleBookList.length === 66 &&

    totalChapters === 1189 &&

    bibleData.length === 365 &&

    uniqueDates.size === 365 &&

    threeChapterDays === 271 &&

    fourChapterDays === 94 &&

    chapterCheck &&

    dateCheck

);


if (finalCheck) {

    console.log("365일 성경통독 데이터 최종 검수 완료");

} else {

    console.error("성경통독 데이터 확인 필요");

}
