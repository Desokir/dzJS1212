
        const questions = [
            { question: "Земля обертається навколо Сонця?", correctAnswer: true, score: 30},
            { question: "2 + 2 = 5?", correctAnswer: false, score: 50 },
            { question: "JavaScript – це мова програмування?", correctAnswer: true, score: 10 },
            { question: "Місяць світиться власним світлом?", correctAnswer: false, score: 10 }
        ];

    
        let currentQuestionIndex = 0;
        let totalScore = 0;

        const questionTextElement = document.getElementById('questionText');
        const question = document.getElementById('question');
        const result = document.getElementById('result');
        const finalScoreElement = document.getElementById('finalScore');

       
        function displayNextQuestion() {
            if (currentQuestionIndex < questions.length) {

                questionTextElement.textContent = questions[currentQuestionIndex].question;
            } else {
                showFinalResult();
            }
        }
        
        function processAnswer(userAnswer) {
            const currentQuestion = questions[currentQuestionIndex];

            if (userAnswer === currentQuestion.correctAnswer) {
                totalScore += currentQuestion.score;
            }

            currentQuestionIndex++;
            displayNextQuestion();
        }

        
        function showFinalResult() {
            
         

            result.style.display = 'block';

            finalScoreElement.textContent = `result  =: ${totalScore} iz 100.`;
        }
