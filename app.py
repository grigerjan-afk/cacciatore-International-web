from flask import Flask, render_template, request

app = Flask(__name__)

TEXTS = {
    'sk': { 
        'Domov': 'Domov',
        'Produkty': 'Produkty',
        'Kontakt': 'Kontakt',
        'Registrácia': 'Registrácia',
        'Budúcnosť automatizácie je tu': 'Budúcnosť automatizácie je tu',
        'Revolúcia v': 'Revolúcia v',
        'AI & Automatizácii': 'AI & Automatizácii',
        'Cacciatore International je priekopník v oblasti umelej inteligencie a automatizácie procesov.': 'Cacciatore International je priekopník v oblasti umelej inteligencie a automatizácie procesov.',
        'Transformujeme spôsob, akým firmy pracujú, pomocou najmodernejších technológií.': 'Transformujeme spôsob, akým firmy pracujú, pomocou najmodernejších technológií.',
        'Zistiť viac': 'Zistiť viac',
        'Kontaktujte nás': 'Kontaktujte nás',
        'O spoločnosti': 'O spoločnosti',
        'Sme moderná IT spoločnosť špecializujúca sa na vývoj AI riešení a automatizáciu podnikových procesov pre firmy po celom svete.': 'Sme moderná IT spoločnosť špecializujúca sa na vývoj AI riešení a automatizáciu podnikových procesov pre firmy po celom svete.',
        'Expertný tím': 'Expertný tím',
        'Náš tím tvoria špičkoví odborníci v oblasti AI, strojového učenia a automatizácie s mnoholetými skúsenosťami.': 'Náš tím tvoria špičkoví odborníci v oblasti AI, strojového učenia a automatizácie s mnoholetými skúsenosťami.',
        'Globálny dosah': 'Globálny dosah',
        'Spolupracujeme s klientmi po celom svete a dodávame riešenia, ktoré zodpovedajú najvyšším medzinárodným štandardom.': 'Spolupracujeme s klientmi po celom svete a dodávame riešenia, ktoré zodpovedajú najvyšším medzinárodným štandardom.',
        'Spoľahlivosť': 'Spoľahlivosť',
        'Poskytujeme bezpečné a spoľahlivé riešenia so zárukou kvality a nepretržitou technickou podporou.': 'Poskytujeme bezpečné a spoľahlivé riešenia so zárukou kvality a nepretržitou technickou podporou.',
        'Naše produkty': 'Naše produkty',
        'Inovatívne riešenia pre automatizáciu a umelú inteligenciu, ktoré posunú vašu firmu do budúcnosti.': 'Inovatívne riešenia pre automatizáciu a umelú inteligenciu, ktoré posunú vašu firmu do budúcnosti.',
        'DEATH TRADING BOT': 'DEATH TRADING BOT',
        'Pokročilé obchodné roboty využívajúce AI algoritmy pre automatizované obchodovanie na finančných trhoch s vysokou presnosťou a rýchlosťou.': 'Pokročilé obchodné roboty využívajúce AI algoritmy pre automatizované obchodovanie na finančných trhoch s vysokou presnosťou a rýchlosťou.',
        'AI Automatizácia': 'AI Automatizácia',
        'Automatizované systémy na báze AI pre optimalizáciu firemných procesov, zvýšenie efektivity a zníženie nákladov.': 'Automatizované systémy na báze AI pre optimalizáciu firemných procesov, zvýšenie efektivity a zníženie nákladov.',
        'Inovačné riešenia': 'Inovačné riešenia',
        'Vývoj na mieru, konzultácie a implementácia najnovších technológií v oblasti AI a automatizácie.': 'Vývoj na mieru, konzultácie a implementácia najnovších technológií v oblasti AI a automatizácie.',
        'Kontaktujte nás': 'Kontaktujte nás',
        'Sme pripravení diskutovať o vašich potrebách a nájsť najlepšie riešenie pre vašu firmu.': 'Sme pripravení diskutovať o vašich potrebách a nájsť najlepšie riešenie pre vašu firmu.',
        'E-mail': 'E-mail',
        'Telefón': 'Telefón',
        'Pondelok - Piatok, 9:00 - 18:00': 'Pondelok - Piatok, 9:00 - 18:00',
        'Sídlo': 'Sídlo',
        'Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E.': 'Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E.',
        'Napíšte nám': 'Napíšte nám',
        'Meno a priezvisko': 'Meno a priezvisko',
        'Zadajte vaše meno...': 'Zadajte vaše meno...',
        'E-mailová adresa': 'E-mailová adresa',
        'Zadajte váš e-mail...': 'Zadajte váš e-mail...',
        'Správa': 'Správa',
        'Popíšte vaše požiadavky...': 'Popíšte vaše požiadavky...',
    'Odoslať správu': 'Odoslať správu',
    'Všetky práva vyhradené.': 'Všetky práva vyhradené.',
        'death_trading_bot_title': 'DEATH TRADING BOT - Pokročilé obchodné roboty využívajúce AI algoritmy pre automatizované obchodovanie na finančných trhoch s vysokou presnosťou a rýchlosťou.',
        'death_trading_bot_subtitle': 'Revolúcia v AI & Automatizácii',
        'death_trading_bot_offer': 'Čo ponúkame',
        'death_trading_bot_offer_text': 'Naša platforma DEATH TRADING BOT využíva pokročilé algoritmy umelej inteligencie na analýzu finančných trhov v reálnom čase. Systém dokáže identifikovať príležitosti, vykonávať obchody a riadiť riziko automaticky, 24 hodín denne.',
        'death_trading_bot_features': [
            'Algoritmické obchodovanie s AI',
            'Pokročilé riadenie rizík',
            'Analýza trhových trendov',
            'Backtesting stratégií',
            'Portfólio optimalizácia',
            'Real-time monitoring',
            'Email: office@cacciatoreint.com'
        ],
        'death_trading_bot_benefits': 'Kľúčové benefity',
        'death_trading_bot_benefits_list': [
            'Zvýšená ziskovosť',
            'Minimizácia rizík',
            '24/7 obchodovanie',
            'Strojové učenie'
        ],
        'death_trading_bot_why': 'Prečo si vybrať naše riešenie?',
        'death_trading_bot_why_text': 'Naša platforma DEATH TRADING BOT kombinuje najnovšie technológie v oblasti umelej inteligencie s hlbokými znalosťami finančných trhov. Poskytujeme komplexné riešenie, ktoré zahŕňa vývoj stratégií, implementáciu, monitoring a podporu.'
    },
    'en': {
        'Domov': 'Home',
        'Produkty': 'Products',
        'Kontakt': 'Contact',
        'Registrácia': 'Register',
        'Budúcnosť automatizácie je tu': 'The future of automation is here',
        'Revolúcia v': 'Revolution in',
        'AI & Automatizácii': 'AI & Automation',
        'Cacciatore International je priekopník v oblasti umelej inteligencie a automatizácie procesov.': 'Cacciatore International is a pioneer in artificial intelligence and process automation.',
        'Transformujeme spôsob, akým firmy pracujú, pomocou najmodernejších technológií.': 'We transform how companies work using cutting-edge technologies.',
        'Zistiť viac': 'Learn more',
        'Kontaktujte nás': 'Contact us',
        'O spoločnosti': 'About us',
        'Sme moderná IT spoločnosť špecializujúca sa na vývoj AI riešení a automatizáciu podnikových procesov pre firmy po celom svete.': 'We are a modern IT company specializing in AI solutions and business process automation for companies worldwide.',
        'Expertný tím': 'Expert team',
        'Náš tím tvoria špičkoví odborníci v oblasti AI, strojového učenia a automatizácie s mnoholetými skúsenosťami.': 'Our team consists of top experts in AI, machine learning, and automation with many years of experience.',
        'Globálny dosah': 'Global reach',
        'Spolupracujeme s klientmi po celom svete a dodávame riešenia, ktoré zodpovedajú najvyšším medzinárodným štandardom.': 'We work with clients worldwide and deliver solutions that meet the highest international standards.',
        'Spoľahlivosť': 'Reliability',
        'Poskytujeme bezpečné a spoľahlivé riešenia so zárukou kvality a nepretržitou technickou podporou.': 'We provide safe and reliable solutions with quality assurance and continuous technical support.',
        'Naše produkty': 'Our products',
        'Inovatívne riešenia pre automatizáciu a umelú inteligenciu, ktoré posunú vašu firmu do budúcnosti.': 'Innovative solutions for automation and artificial intelligence to move your company into the future.',
        'DEATH TRADING BOT': 'DEATH TRADING BOT',
        'Pokročilé obchodné roboty využívajúce AI algoritmy pre automatizované obchodovanie na finančných trhoch s vysokou presnosťou a rýchlosťou.': 'Advanced trading robots using AI algorithms for automated trading on financial markets with high accuracy and speed.',
        'AI Automatizácia': 'AI Automation',
        'Automatizované systémy na báze AI pre optimalizáciu firemných procesov, zvýšenie efektivity a zníženie nákladov.': 'AI-based automated systems for optimizing business processes, increasing efficiency, and reducing costs.',
        'Inovačné riešenia': 'Innovative solutions',
        'Vývoj na mieru, konzultácie a implementácia najnovších technológií v oblasti AI a automatizácie.': 'Custom development, consulting, and implementation of the latest technologies in AI and automation.',
        'Kontaktujte nás': 'Contact us',
        'Sme pripravení diskutovať o vašich potrebách a nájsť najlepšie riešenie pre vašu firmu.': 'We are ready to discuss your needs and find the best solution for your company.',
        'E-mail': 'E-mail',
        'Telefón': 'Phone',
        'Pondelok - Piatok, 9:00 - 18:00': 'Monday - Friday, 9:00 - 18:00',
        'Sídlo': 'Headquarters',
        'Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E.': 'Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E.',
        'Napíšte nám': 'Write to us',
        'Meno a priezvisko': 'Full name',
        'Zadajte vaše meno...': 'Enter your name...',
        'E-mailová adresa': 'E-mail address',
        'Zadajte váš e-mail...': 'Enter your e-mail...',
        'Správa': 'Message',
        'Popíšte vaše požiadavky...': 'Describe your requirements...',
        'Odoslať správu': 'Send message',
    'Všetky práva vyhradené.': 'All rights reserved.',
    'ai_automation_title': 'AI Automation',
    'ai_automation_text': 'AI-based automated systems for optimizing business processes, increasing efficiency, and reducing costs.',
    'ai_automation_features': [
        'Workflow automation',
        'Predictive analytics',
        'Integration with existing systems'
    ],
    'innovative_solutions_title': 'Innovative solutions',
    'innovative_solutions_text': 'Custom development, consulting, and implementation of the latest technologies in AI and automation.',
    'innovative_solutions_features': [
        'Custom development',
        'Consulting',
        'Technology implementation'
    ],
    }
}

@app.route('/registracia', methods=['GET', 'POST'])
def registracia():
    return render_template('registracia.html')

@app.route('/')
def home():
    lang = request.args.get('lang', 'sk')
    if lang not in ['sk', 'en']:
        lang = 'sk'
    texts = TEXTS[lang]
    return render_template('index.html', texts=texts, lang=lang)

@app.route('/death-trading-bot')
def death_trading_bot():
    lang = request.args.get('lang', 'sk')
    if lang not in ['sk', 'en']:
        lang = 'sk'
    texts = TEXTS[lang]
    return render_template('death_trading_bot.html', texts=texts, lang=lang)

@app.route('/ai-automatizacia')
def ai_automatizacia():
    lang = request.args.get('lang', 'sk')
    if lang not in ['sk', 'en']:
        lang = 'sk'
    texts = TEXTS[lang]
    return render_template('ai_automatizacia.html', texts=texts, lang=lang)

@app.route('/inovacne-riesenia')
def inovacne_riesenia():
    lang = request.args.get('lang', 'sk')
    if lang not in ['sk', 'en']:
        lang = 'sk'
    texts = TEXTS[lang]
    return render_template('inovacne_riesenia.html', texts=texts, lang=lang)

if __name__ == '__main__':
    app.run(debug=True)
