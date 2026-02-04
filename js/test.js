(function () {
    const correctAnswers = {
        1: 'B',  // MVT (Model-View-Template)
        2: 'C',  // python manage.py startapp myapp
        3: 'B',  // get()
        4: 'C',  // urls.py
        5: 'C',  // {% for ... in ... %}
        6: 'B',  // Для защиты от CSRF
        7: 'C',  // ModelViewSet
        8: 'B',  // is_valid()
        9: 'A',  // @login_required
        10: 'C', // Router
        11: 'C', // first()
        12: 'B', // Миграции (Migrations)
        13: 'C', // ForeignKey
        14: 'B', // {% load static %} и <link href="{% static 'style.css' %}">
        15: 'B', // ModelSerializer
        16: 'C', // PUT
        17: 'B', // False
        18: 'C', // IsAuthenticated
        19: 'B', // Указать write_only=True
        20: 'A'  // python manage.py runserver
    };
        const totalQuestions = Object.keys(correctAnswers).length;
        let testChecked = false; // флаг, чтобы нельзя было пересчитать и менять ответы

        document.getElementById('check-test').addEventListener('click', function () {
            // Если уже проверяли — ничего не делаем
            if (testChecked) {
                return;
            }

            let correctCount = 0;

            for (let i = 1; i <= totalQuestions; i++) {
                const qName = 'q' + i;
                const questionBlock = document.getElementById('question-' + i);

                // Сбрасываем предыдущую подсветку
                questionBlock.classList.remove('correct', 'incorrect');

                const checked = document.querySelector('input[name="' + qName + '"]:checked');
                const userAnswer = checked ? checked.value : null;

                if (userAnswer === correctAnswers[i]) {
                    correctCount++;
                    questionBlock.classList.add('correct');
                } else {
                    questionBlock.classList.add('incorrect');
                }
            }

            const percent = Math.round((correctCount / totalQuestions) * 100);
            const resultText = document.getElementById('result-text');
            const resultBox = document.getElementById('test-result');

            resultText.textContent = correctCount + ' из ' + totalQuestions +
                ' правильных ответов (' + percent + '%).';
            resultBox.style.display = 'block';

            // После проверки блокируем все радио-кнопки,
            // чтобы больше нельзя было менять ответы
            const allInputs = document.querySelectorAll(
                '.questions-container input[type="radio"]'
            );
            allInputs.forEach(function (input) {
                input.disabled = true;
            });

            testChecked = true;
        });
    })();
