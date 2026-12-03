document.addEventListener('DOMContentLoaded', () => {
    const tarotDeck = [
        {
            name: '바보 (The Fool)',
            img: 'images/RWS_Tarot_00_Fool.jpg',
            time: '해가 뜰 무렵',
            color: '하늘색',
            love: '새로운 만남이나 자유로운 연애를 시작할 수 있습니다. 얽매이지 않는 관계를 즐겨보세요.',
            future: '새로운 시작, 모험, 그리고 무한한 가능성이 열려 있습니다. 계획되지 않은 여행을 떠나보는 것도 좋습니다.'
        },
        {
            name: '마법사 (The Magician)',
            img: 'images/RWS_Tarot_01_Magician.jpg',
            time: '오전 9시',
            color: '노란색',
            love: '당신의 매력이 최고조에 달합니다. 자신감을 갖고 다가가면 좋은 결과가 있을 것입니다.',
            future: '창의력과 재능을 발휘하여 원하는 것을 이룰 수 있는 시기입니다. 새로운 기술을 배워보세요.'
        },
        {
            name: '고위 여사제 (The High Priestess)',
            img: 'images/RWS_Tarot_02_High_Priestess.jpg',
            time: '자정',
            color: '은색',
            love: '감성적이고 정신적인 교감이 중요해집니다. 마음의 소리에 귀 기울여 보세요.',
            future: '직관과 통찰력이 강해지는 시기입니다. 명상을 통해 내면의 목소리를 들어보는 것이 좋습니다.'
        },
        {
            name: '여제 (The Empress)',
            img: 'images/RWS_Tarot_03_Empress.jpg',
            time: '오후 2시',
            color: '초록색',
            love: '관계가 더욱 풍요로워지고 안정됩니다. 사랑하는 사람과 편안한 시간을 보내세요.',
            future: '풍요와 번영을 누리게 될 것입니다. 진행 중인 프로젝트에서 좋은 성과를 기대할 수 있습니다.'
        },
        {
            name: '황제 (The Emperor)',
            img: 'images/RWS_Tarot_04_Emperor.jpg',
            time: '오후 4시',
            color: '빨간색',
            love: '안정적이고 책임감 있는 관계를 추구하게 됩니다. 관계의 주도권을 잡아보세요.',
            future: '권위와 리더십을 발휘하여 목표를 달성할 수 있습니다. 체계적인 계획을 세우는 것이 중요합니다.'
        },
        {
            name: '교황 (The Hierophant)',
            img: 'images/RWS_Tarot_05_Hierophant.jpg',
            time: '오전 10시',
            color: '금색',
            love: '전통적인 가치관이나 사회적 통념에 맞는 관계를 생각하게 됩니다. 조언을 구해봐도 좋습니다.',
            future: '전통과 관습을 따르는 것이 도움이 될 수 있습니다. 멘토나 스승을 만날 수 있습니다.'
        },
        {
            name: '연인 (The Lovers)',
            img: 'images/RWS_Tarot_06_Lovers.jpg',
            time: '해질 무렵',
            color: '분홍색',
            love: '운명적인 만남이나 관계의 중요한 선택의 기로에 놓일 수 있습니다. 마음이 이끄는 대로 선택하세요.',
            future: '중요한 결정을 내려야 할 시기입니다. 파트너십이나 협력이 좋은 결과를 가져올 것입니다.'
        },
        {
            name: '전차 (The Chariot)',
            img: 'images/RWS_Tarot_07_Chariot.jpg',
            time: '정오',
            color: '검은색과 흰색',
            love: '적극적으로 관계를 이끌어 나갈 때입니다. 목표를 향해 돌진하면 사랑을 쟁취할 수 있습니다.',
            future: '강력한 의지와 자신감으로 목표를 향해 나아가면 승리할 수 있습니다. 이사나 여행운이 좋습니다.'
        },
        {
            name: '힘 (Strength)',
            img: 'images/RWS_Tarot_08_Strength.jpg',
            time: '오후 1시',
            color: '주황색',
            love: '부드러운 카리스마와 인내심으로 관계의 어려움을 극복할 수 있습니다. 진심으로 소통해보세요.',
            future: '내면의 힘과 용기를 발휘할 때입니다. 어려운 상황도 지혜롭게 해결할 수 있습니다.'
        },
        {
            name: '은둔자 (The Hermit)',
            img: 'images/RWS_Tarot_09_Hermit.jpg',
            time: '늦은 밤',
            color: '회색',
            love: '혼자만의 시간을 가지며 관계를 되돌아볼 필요가 있습니다. 성급한 결정은 금물입니다.',
            future: '자기 성찰과 탐구의 시간입니다. 잠시 멈춰서 자신의 길을 고민해보는 것이 좋습니다.'
        },
        {
            name: '운명의 수레바퀴 (Wheel of Fortune)',
            img: 'images/RWS_Tarot_10_Wheel_of_Fortune.jpg',
            time: '시시각각',
            color: '보라색',
            love: '관계에 예상치 못한 변화가 찾아올 수 있습니다. 긍정적인 흐름을 타는 것이 중요합니다.',
            future: '운명적인 전환점을 맞이하게 됩니다. 변화의 흐름에 몸을 맡기면 새로운 기회가 찾아옵니다.'
        },
        {
            name: '정의 (Justice)',
            img: 'images/RWS_Tarot_11_Justice.jpg',
            time: '오전 11시',
            color: '남색',
            love: '균형과 공정함이 중요한 시기입니다. 이성적인 판단으로 관계를 바라보세요.',
            future: '중요한 결정이나 계약에서 공정한 결과를 얻게 됩니다. 원인과 결과가 명확해지는 시기입니다.'
        },
        {
            name: '매달린 남자 (The Hanged Man)',
            img: 'images/RWS_Tarot_12_Hanged_Man.jpg',
            time: '새벽',
            color: '물색',
            love: '관계에 있어 희생이나 인내가 필요할 수 있습니다. 다른 관점에서 상황을 바라보세요.',
            future: '잠시 멈추고 다른 시각으로 문제를 바라볼 필요가 있습니다. 기다림을 통해 새로운 깨달음을 얻게 됩니다.'
        },
        {
            name: '죽음 (Death)',
            img: 'images/RWS_Tarot_13_Death.jpg',
            time: '일몰 후',
            color: '검은색',
            love: '오래된 관계가 끝나고 새로운 시작을 맞이할 수 있습니다. 변화를 두려워하지 마세요.',
            future: '큰 변화와 끝, 그리고 새로운 시작을 의미합니다. 과거의 것을 정리하고 새롭게 태어날 준비를 하세요.'
        },
        {
            name: '절제 (Temperance)',
            img: 'images/RWS_Tarot_14_Temperance.jpg',
            time: '오후 3시',
            color: '아이보리색',
            love: '서로 다른 것을 조화롭게 융화시키는 능력이 중요합니다. 이해와 타협으로 관계를 발전시키세요.',
            future: '균형과 조화를 통해 안정을 찾게 됩니다. 과유불급의 자세로 중도를 지키는 것이 좋습니다.'
        },
        {
            name: '악마 (The Devil)',
            img: 'images/RWS_Tarot_15_Devil.jpg',
            time: '밤 10시',
            color: '짙은 갈색',
            love: '집착이나 잘못된 관계에 얽매여 있을 수 있습니다. 현실을 직시하고 관계를 재검토해야 합니다.',
            future: '물질적인 욕망이나 중독에 빠지지 않도록 주의해야 합니다. 부정적인 관계나 습관을 끊어낼 필요가 있습니다.'
        },
        {
            name: '탑 (The Tower)',
            img: 'images/RWS_Tarot_16_Tower.jpg',
            time: '번개가 칠 때',
            color: '진홍색',
            love: '예상치 못한 충격적인 사건으로 관계가 급변할 수 있습니다. 이별의 가능성도 있습니다.',
            future: '갑작스러운 변화나 위기가 닥칠 수 있습니다. 하지만 이는 새로운 시작을 위한 파괴일 수 있습니다.'
        },
        {
            name: '별 (The Star)',
            img: 'images/RWS_Tarot_17_Star.jpg',
            time: '별이 빛나는 밤',
            color: '터키석색',
            love: '순수한 사랑과 희망이 가득한 시기입니다. 긍정적인 미래를 꿈꾸며 관계를 발전시켜 나가세요.',
            future: '희망과 영감을 얻게 됩니다. 꿈과 목표를 향한 길이 밝게 빛나고 있습니다.'
        },
        {
            name: '달 (The Moon)',
            img: 'images/RWS_Tarot_18_Moon.jpg',
            time: '달이 뜬 밤',
            color: '쪽빛',
            love: '불안감이나 오해가 관계에 영향을 줄 수 있습니다. 숨겨진 진실이나 감정에 주의를 기울여야 합니다.',
            future: '불확실하고 혼란스러운 상황에 처할 수 있습니다. 감정에 휩쓸리지 말고 직관을 믿어보세요.'
        },
        {
            name: '태양 (The Sun)',
            img: 'images/RWS_Tarot_19_Sun.jpg',
            time: '햇살 좋은 정오',
            color: '황금색',
            love: '긍정과 활력이 넘치는 행복한 관계를 누리게 됩니다. 결혼이나 임신운도 좋습니다.',
            future: '성공과 행복, 풍요가 보장됩니다. 모든 일이 순조롭게 풀리고 긍정적인 결과가 있을 것입니다.'
        },
        {
            name: '심판 (Judgement)',
            img: 'images/RWS_Tarot_20_Judgement.jpg',
            time: '아침',
            color: '코발트 블루',
            love: '과거의 관계를 되돌아보고 중요한 결정을 내리게 됩니다. 재회의 가능성도 있습니다.',
            future: '과거의 노력에 대한 보상을 받고 새로운 부름을 받게 됩니다. 인생의 중요한 전환점이 될 수 있습니다.'
        },
        {
            name: '세계 (The World)',
            img: 'images/RWS_Tarot_21_World.jpg',
            time: '언제나',
            color: '무지개색',
            love: '관계가 완성되고 안정적인 행복을 누리게 됩니다. 완벽한 조화를 이루는 시기입니다.',
            future: '프로젝트나 목표의 성공적인 완성을 의미합니다. 노력의 결실을 맺고 큰 성취감을 맛보게 될 것입니다.'
        }
    ];

    const drawButton = document.getElementById('draw-button');
    const cardArea = document.getElementById('card-area');
    const resultArea = document.getElementById('result-area');

    drawButton.addEventListener('click', drawCards);

    function drawCards() {
        // Shuffle deck and pick 3 cards
        const shuffledDeck = tarotDeck.sort(() => 0.5 - Math.random());
        const selectedCards = shuffledDeck.slice(0, 3);

        // Clear previous results
        cardArea.innerHTML = '';
        resultArea.innerHTML = '';
        resultArea.style.display = 'none';

        // Display cards with animation
        selectedCards.forEach((card, index) => {
            const cardContainer = document.createElement('div');
            cardContainer.className = 'col-lg-3 col-md-4 col-sm-6 col-8 card-container';
            
            const cardFlip = document.createElement('div');
            cardFlip.className = 'card-flip';

            const cardBack = document.createElement('div');
            cardBack.className = 'card-face card-back';
            cardBack.textContent = '✨';

            const cardFront = document.createElement('div');
            cardFront.className = 'card-face card-front';
            const img = document.createElement('img');
            img.src = card.img;
            img.alt = card.name;
            cardFront.appendChild(img);

            cardFlip.appendChild(cardBack);
            cardFlip.appendChild(cardFront);
            cardContainer.appendChild(cardFlip);
            cardArea.appendChild(cardContainer);

            // Animate card flip
            setTimeout(() => {
                cardContainer.classList.add('flipped');
            }, (index + 1) * 500);
        });

        // Generate and display result after animations
        setTimeout(() => {
            generateResult(selectedCards);
            resultArea.style.display = 'block';
        }, 2500);
    }

    function generateResult(cards) {
        const [card1, card2, card3] = cards;

        const resultHTML = `
            <h2 class="mb-4">오늘의 운세</h2>
            <div class="row">
                <div class="col-md-6 mb-4">
                    <h5>🔮 종합 운세</h5>
                    <p>${generateOverallFortune(card1, card2, card3)}</p>
                </div>
                <div class="col-md-6 mb-4">
                    <h5>💖 인연운</h5>
                    <p>${card2.love}</p>
                </div>
                <div class="col-md-6 mb-4">
                    <h5>🌟 앞으로 생길 일</h5>
                    <p>${card3.future}</p>
                </div>
                <div class="col-md-6 mb-4">
                    <h5>🎨 행운의 색과 시간</h5>
                    <p><strong>색깔:</strong> ${card1.color}<br><strong>시간:</strong> ${card1.time}</p>
                </div>
            </div>
        `;
        resultArea.innerHTML = resultHTML;
    }

    function generateOverallFortune(c1, c2, c3) {
        // A simple logic to combine keywords for a more "unique" reading.
        // Each card text is already a complete sentence, so the parts are joined
        // with connectives (…합니다. 특히 …) instead of being glued to a particle
        // such as "…습니다의 기운이 강하며".
        const part1 = c1.future.split('.')[0].trim();
        const part2 = c2.name.split('(')[0].trim();
        const part3 = c3.love.split('.')[0].trim();

        return `${part1}. 특히 ${part2} 카드의 기운이 더해져 ${part3}. 전반적으로 긍정적인 변화를 기대해 볼 수 있는 하루입니다.`;
    }
});