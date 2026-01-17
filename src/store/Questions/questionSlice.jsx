import { createSlice } from "@reduxjs/toolkit";

const initialQuestions = {
    currentQuiz: {},
    Quizes: [
        {
            id: 1,
            subjectName: 'math',
            questions: [
                {
                    id: 'Q1',
                    question: 'Waa maxay natiijada 5 + 3?',
                    options: [
                        { id: 'OP1', answer: '7' },
                        { id: 'OP2', answer: '8' },
                        { id: 'OP3', answer: '9' },
                    ],
                    correctAnswer: { id: 'OP2', answer: '8' }
                },
                {
                    id: 'Q2',
                    question: 'Waa maxay 9 × 6?',
                    options: [
                        { id: 'OP1', answer: '54' },
                        { id: 'OP2', answer: '45' },
                        { id: 'OP3', answer: '56' },
                    ],
                    correctAnswer: { id: 'OP1', answer: '54' }
                },
                {
                    id: 'Q3',
                    question: 'Haddii x = 4, maxay tahay x²?',
                    options: [
                        { id: 'OP1', answer: '8' },
                        { id: 'OP2', answer: '12' },
                        { id: 'OP3', answer: '16' },
                    ],
                    correctAnswer: { id: 'OP3', answer: '16' }
                },
                {
                    id: 'Q4',
                    question: 'Waa maxay wadarta 12 + 15?',
                    options: [
                        { id: 'OP1', answer: '27' },
                        { id: 'OP2', answer: '25' },
                        { id: 'OP3', answer: '28' },
                    ],
                    correctAnswer: { id: 'OP1', answer: '27' }
                },
                {
                    id: 'Q5',
                    question: 'Waa maxay farqiga u dhexeeya 20 iyo 13?',
                    options: [
                        { id: 'OP1', answer: '8' },
                        { id: 'OP2', answer: '7' },
                        { id: 'OP3', answer: '9' },
                    ],
                    correctAnswer: { id: 'OP2', answer: '7' }
                },
                {
                    id: 'Q6',
                    question: 'Waa maxay 100 ÷ 10?',
                    options: [
                        { id: 'OP1', answer: '10' },
                        { id: 'OP2', answer: '5' },
                        { id: 'OP3', answer: '20' },
                    ],
                    correctAnswer: { id: 'OP1', answer: '10' }
                },
                {
                    id: 'Q7',
                    question: 'Waa maxay 3³ (3 kor loo qaaday 3)?',
                    options: [
                        { id: 'OP1', answer: '6' },
                        { id: 'OP2', answer: '9' },
                        { id: 'OP3', answer: '27' },
                    ],
                    correctAnswer: { id: 'OP3', answer: '27' }
                },
                {
                    id: 'Q8',
                    question: 'Waa maxay xalka x ee x + 5 = 9?',
                    options: [
                        { id: 'OP1', answer: '3' },
                        { id: 'OP2', answer: '4' },
                        { id: 'OP3', answer: '5' },
                    ],
                    correctAnswer: { id: 'OP2', answer: '4' }
                },
                {
                    id: 'Q9',
                    question: 'Waa maxay cabbirka wareeg leh radius = 7, haddii π = 3.14? (A = πr²)',
                    options: [
                        { id: 'OP1', answer: '153.86' },
                        { id: 'OP2', answer: '140' },
                        { id: 'OP3', answer: '120' },
                    ],
                    correctAnswer: { id: 'OP1', answer: '153.86' }
                },
                {
                    id: 'Q10',
                    question: 'Haddii buundada 50% laga helo 200 dhibcood, imisa dhibcood ayaa la helayaa?',
                    options: [
                        { id: 'OP1', answer: '100' },
                        { id: 'OP2', answer: '50' },
                        { id: 'OP3', answer: '150' },
                    ],
                    correctAnswer: { id: 'OP1', answer: '100' }
                }
            ]

        },
        {
            id: 2,
            subjectName: 'javaScript',
            questions: [
                {
                    id: 'Q1',
                    question: 'Waa maxay JavaScript?',
                    options: [
                        { id: 'OP1', answer: 'Luqad database ah' },
                        { id: 'OP2', answer: 'Luqad lagu sameeyo webka dhinaciisa client-ka' },
                        { id: 'OP3', answer: 'System operating ah' },
                    ],
                    correctAnswer: { id: 'OP2', answer: 'Luqad lagu sameeyo webka dhinaciisa client-ka' }
                },
                {
                    id: 'Q2',
                    question: 'Maxaa lagu qoraa JavaScript code?',
                    options: [
                        { id: 'OP1', answer: 'Tag <script>' },
                        { id: 'OP2', answer: '<js>' },
                        { id: 'OP3', answer: '<javascript>' },
                    ],
                    correctAnswer: { id: 'OP1', answer: 'Tag <script>' }
                },
                {
                    id: 'Q3',
                    question: 'Waa maxay “variable” ee JavaScript?',
                    options: [
                        { id: 'OP1', answer: 'Qodob xog lagu kaydiyo' },
                        { id: 'OP2', answer: 'Function la waco' },
                        { id: 'OP3', answer: 'Element HTML ah' },
                    ],
                    correctAnswer: { id: 'OP1', answer: 'Qodob xog lagu kaydiyo' }
                },
                {
                    id: 'Q4',
                    question: 'Midkee sax ah si loo abuuro variable cusub?',
                    options: [
                        { id: 'OP1', answer: 'let name = "Ali";' },
                        { id: 'OP2', answer: 'variable name = "Ali";' },
                        { id: 'OP3', answer: 'new name = "Ali";' },
                    ],
                    correctAnswer: { id: 'OP1', answer: 'let name = "Ali";' }
                },
                {
                    id: 'Q5',
                    question: 'Waa maxay natiijada typeof 5?',
                    options: [
                        { id: 'OP1', answer: 'number' },
                        { id: 'OP2', answer: 'string' },
                        { id: 'OP3', answer: 'boolean' },
                    ],
                    correctAnswer: { id: 'OP1', answer: 'number' }
                },
                {
                    id: 'Q6',
                    question: 'Function JavaScript lagu abuuro sidee buu u egyahay?',
                    options: [
                        { id: 'OP1', answer: 'function myFunc() { }' },
                        { id: 'OP2', answer: 'create function myFunc() { }' },
                        { id: 'OP3', answer: 'def myFunc() { }' },
                    ],
                    correctAnswer: { id: 'OP1', answer: 'function myFunc() { }' }
                },
                {
                    id: 'Q7',
                    question: 'Maxaa soo saaraya console.log(2 + "2")?',
                    options: [
                        { id: 'OP1', answer: '4' },
                        { id: 'OP2', answer: '"22"' },
                        { id: 'OP3', answer: 'error' },
                    ],
                    correctAnswer: { id: 'OP2', answer: '"22"' }
                },
                {
                    id: 'Q8',
                    question: 'Waa maxay array ee JavaScript?',
                    options: [
                        { id: 'OP1', answer: 'Object keliya' },
                        { id: 'OP2', answer: 'Urur xog badan oo isku nooc ah' },
                        { id: 'OP3', answer: 'Code lagu xakameeyo HTML' },
                    ],
                    correctAnswer: { id: 'OP2', answer: 'Urur xog badan oo isku nooc ah' }
                },
                {
                    id: 'Q9',
                    question: 'Waa maxay “===” ee JavaScript?',
                    options: [
                        { id: 'OP1', answer: 'Isbarbardhig qiime iyo noocba' },
                        { id: 'OP2', answer: 'Kaliya qiimaha' },
                        { id: 'OP3', answer: 'Kaliya nooca' },
                    ],
                    correctAnswer: { id: 'OP1', answer: 'Isbarbardhig qiime iyo noocba' }
                },
                {
                    id: 'Q10',
                    question: 'Midkee sax ah si loo qoro comment hal sadar ah?',
                    options: [
                        { id: 'OP1', answer: '<!-- comment -->' },
                        { id: 'OP2', answer: '// comment' },
                        { id: 'OP3', answer: '# comment' },
                    ],
                    correctAnswer: { id: 'OP2', answer: '// comment' }
                }
            ]
        },
        {
            id: 3,
            subjectName: 'Html&css',
            questions: [
                {
                    id: 'Q1',
                    question: 'Waa maxay HTML?',
                    options: [
                        { id: 'OP1', answer: 'Luqad lagu qoraa styles-ka webka' },
                        { id: 'OP2', answer: 'Luqad lagu dhisaa qaabka webka (structure)' },
                        { id: 'OP3', answer: 'Luqad database ah' },
                    ],
                    correctAnswer: { id: 'OP2', answer: 'Luqad lagu dhisaa qaabka webka (structure)' }
                },
                {
                    id: 'Q2',
                    question: 'Tag kee ayaa loo isticmaalaa in lagu qoro cinwaan weyn?',
                    options: [
                        { id: 'OP1', answer: '<title>' },
                        { id: 'OP2', answer: '<h1>' },
                        { id: 'OP3', answer: '<head>' },
                    ],
                    correctAnswer: { id: 'OP2', answer: '<h1>' }
                },
                {
                    id: 'Q3',
                    question: 'Midkee sax ah si loo qoro link?',
                    options: [
                        { id: 'OP1', answer: '<link href="example.com">Example</link>' },
                        { id: 'OP2', answer: '<a href="example.com">Example</a>' },
                        { id: 'OP3', answer: '<url>example.com</url>' },
                    ],
                    correctAnswer: { id: 'OP2', answer: '<a href="example.com">Example</a>' }
                },
                {
                    id: 'Q4',
                    question: 'Waa maxay CSS?',
                    options: [
                        { id: 'OP1', answer: 'Luqad lagu maamulo xogta' },
                        { id: 'OP2', answer: 'Luqad lagu qurxiyo (style) webka' },
                        { id: 'OP3', answer: 'Luqad lagu sameeyo animation 3D ah' },
                    ],
                    correctAnswer: { id: 'OP2', answer: 'Luqad lagu qurxiyo (style) webka' }
                },
                {
                    id: 'Q5',
                    question: 'Property kee ayaa lagu beddelaa midabka qoraalka CSS?',
                    options: [
                        { id: 'OP1', answer: 'text-color' },
                        { id: 'OP2', answer: 'font-color' },
                        { id: 'OP3', answer: 'color' },
                    ],
                    correctAnswer: { id: 'OP3', answer: 'color' }
                },
                {
                    id: 'Q6',
                    question: 'Tag kee HTML ah ayaa lagu daraa sawir?',
                    options: [
                        { id: 'OP1', answer: '<img>' },
                        { id: 'OP2', answer: '<picture>' },
                        { id: 'OP3', answer: '<src>' },
                    ],
                    correctAnswer: { id: 'OP1', answer: '<img>' }
                },
                {
                    id: 'Q7',
                    question: 'Midkee sax ah si CSS loogu xiro HTML?',
                    options: [
                        { id: 'OP1', answer: '<link rel="stylesheet" href="style.css">' },
                        { id: 'OP2', answer: '<style src="style.css">' },
                        { id: 'OP3', answer: '<css link="style.css">' },
                    ],
                    correctAnswer: { id: 'OP1', answer: '<link rel="stylesheet" href="style.css">' }
                },
                {
                    id: 'Q8',
                    question: 'Property kee ayaa lagu beddelaa background-ka?',
                    options: [
                        { id: 'OP1', answer: 'bgcolor' },
                        { id: 'OP2', answer: 'background-color' },
                        { id: 'OP3', answer: 'color-bg' },
                    ],
                    correctAnswer: { id: 'OP2', answer: 'background-color' }
                },
                {
                    id: 'Q9',
                    question: 'Midkee sax ah si loo qoro comment gudaha CSS?',
                    options: [
                        { id: 'OP1', answer: '// comment' },
                        { id: 'OP2', answer: '<!-- comment -->' },
                        { id: 'OP3', answer: '/* comment */' },
                    ],
                    correctAnswer: { id: 'OP3', answer: '/* comment */' }
                },
                {
                    id: 'Q10',
                    question: 'Property kee ayaa lagu beddelaa cabbirka font-ka?',
                    options: [
                        { id: 'OP1', answer: 'font-size' },
                        { id: 'OP2', answer: 'text-size' },
                        { id: 'OP3', answer: 'size-font' },
                    ],
                    correctAnswer: { id: 'OP1', answer: 'font-size' }
                }
            ]


        }
    ]



}



const questionSlice = createSlice({
    name: 'questions',
    initialState: initialQuestions,
    reducers: {
        currentQuiz(state, action) {
            state.currentQuiz = state.Quizes.find((quiz) => quiz.id === action.payload.id)
        }
    }
})

export const quizSliceActions = questionSlice.actions

export default questionSlice