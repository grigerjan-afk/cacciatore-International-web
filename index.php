<?php
// Jednoduchý jazykový slovník
$lang = isset($_GET['lang']) && $_GET['lang'] === 'en' ? 'en' : 'sk';
$texts = [
    'sk' => [
        'title' => 'Cacciatore International - AI & Automatizácia',
        'future' => 'Budúcnosť automatizácie je tu',
        'revolution' => 'Revolúcia v',
        'ai_auto' => 'AI & Automatizácii',
        'about' => 'O spoločnosti',
        'about_desc' => 'Sme moderná IT spoločnosť špecializujúca sa na vývoj AI riešení a automatizáciu podnikových procesov pre firmy po celom svete.',
        'team' => 'Expertný tím',
        'team_desc' => 'Náš tím tvoria špičkoví odborníci v oblasti AI, strojového učenia a automatizácie s mnoholetými skúsenosťami.',
        'reach' => 'Globálny dosah',
        'reach_desc' => 'Spolupracujeme s klientmi po celom svete a dodávame riešenia, ktoré zodpovedajú najvyšším medzinárodným štandardom.',
        'reliability' => 'Spoľahlivosť',
        'reliability_desc' => 'Poskytujeme bezpečné a spoľahlivé riešenia so zárukou kvality a nepretržitou technickou podporou.',
        'products' => 'Naše produkty',
        'products_desc' => 'Inovatívne riešenia pre automatizáciu a umelú inteligenciu, ktoré posunú vašu firmu do budúcnosti.',
        'dtb_title' => 'DEATH TRADING BOT',
        'dtb_desc' => 'Pokročilé obchodné roboty využívajúce AI algoritmy pre automatizované obchodovanie na finančných trhoch s vysokou presnosťou a rýchlosťou.',
        'dtb_features' => ['Algoritmické obchodovanie', 'Riadenie rizík', 'Analýza trhových trendov'],
        'ai_title' => 'AI Automatizácia',
        'ai_desc' => 'Automatizované systémy na báze AI pre optimalizáciu firemných procesov, zvýšenie efektivity a zníženie nákladov.',
        'ai_features' => ['Automatizácia workflow', 'Prediktívna analýza', 'Integrácia s existujúcimi systémami'],
        'innov_title' => 'Inovačné riešenia',
        'innov_desc' => 'Vývoj na mieru, konzultácie a implementácia najnovších technológií v oblasti AI a automatizácie.',
        'innov_features' => ['Vývoj na mieru', 'Konzultácie', 'Implementácia technológií'],
        'contact' => 'Kontaktujte nás',
        'contact_desc' => 'Sme pripravení diskutovať o vašich potrebách a nájsť najlepšie riešenie pre vašu firmu.',
        'rights' => 'Všetky práva vyhradené.'
    ],
    'en' => [
        'title' => 'Cacciatore International - AI & Automation',
        'future' => 'The future of automation is here',
        'revolution' => 'Revolution in',
        'ai_auto' => 'AI & Automation',
        'about' => 'About us',
        'about_desc' => 'We are a modern IT company specializing in AI solutions and business process automation for companies worldwide.',
        'team' => 'Expert team',
        'team_desc' => 'Our team consists of top experts in AI, machine learning, and automation with many years of experience.',
        'reach' => 'Global reach',
        'reach_desc' => 'We work with clients worldwide and deliver solutions that meet the highest international standards.',
        'reliability' => 'Reliability',
        'reliability_desc' => 'We provide safe and reliable solutions with quality assurance and continuous technical support.',
        'products' => 'Our products',
        'products_desc' => 'Innovative solutions for automation and artificial intelligence to move your company into the future.',
        'dtb_title' => 'DEATH TRADING BOT',
        'dtb_desc' => 'Advanced trading robots using AI algorithms for automated trading on financial markets with high accuracy and speed.',
        'dtb_features' => ['Algorithmic trading', 'Risk management', 'Market trend analysis'],
        'ai_title' => 'AI Automation',
        'ai_desc' => 'AI-based automated systems for optimizing business processes, increasing efficiency, and reducing costs.',
        'ai_features' => ['Workflow automation', 'Predictive analytics', 'Integration with existing systems'],
        'innov_title' => 'Innovative solutions',
        'innov_desc' => 'Custom development, consulting, and implementation of the latest technologies in AI and automation.',
        'innov_features' => ['Custom development', 'Consulting', 'Technology implementation'],
        'contact' => 'Contact us',
        'contact_desc' => 'We are ready to discuss your needs and find the best solution for your company.',
        'rights' => 'All rights reserved.'
    ]
];
$t = $texts[$lang];
?>
<!DOCTYPE html>
<html lang="<?php echo $lang; ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $t['title']; ?></title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <nav>
        <a href="/?lang=sk">SK</a> | <a href="/?lang=en">EN</a>
    </nav>
    <h1><?php echo $t['future']; ?></h1>
    <h2><?php echo $t['revolution']; ?> <span><?php echo $t['ai_auto']; ?></span></h2>
    <section>
        <h2><?php echo $t['about']; ?></h2>
        <p><?php echo $t['about_desc']; ?></p>
        <h3><?php echo $t['team']; ?></h3>
        <p><?php echo $t['team_desc']; ?></p>
        <h3><?php echo $t['reach']; ?></h3>
        <p><?php echo $t['reach_desc']; ?></p>
        <h3><?php echo $t['reliability']; ?></h3>
        <p><?php echo $t['reliability_desc']; ?></p>
    </section>
    <section>
        <h2><?php echo $t['products']; ?></h2>
        <p><?php echo $t['products_desc']; ?></p>
        <div>
            <h3><?php echo $t['dtb_title']; ?></h3>
            <p><?php echo $t['dtb_desc']; ?></p>
            <ul>
                <?php foreach($t['dtb_features'] as $f) echo "<li>$f</li>"; ?>
            </ul>
        </div>
        <div>
            <h3><?php echo $t['ai_title']; ?></h3>
            <p><?php echo $t['ai_desc']; ?></p>
            <ul>
                <?php foreach($t['ai_features'] as $f) echo "<li>$f</li>"; ?>
            </ul>
        </div>
        <div>
            <h3><?php echo $t['innov_title']; ?></h3>
            <p><?php echo $t['innov_desc']; ?></p>
            <ul>
                <?php foreach($t['innov_features'] as $f) echo "<li>$f</li>"; ?>
            </ul>
        </div>
    </section>
    <section>
        <h2><?php echo $t['contact']; ?></h2>
        <p><?php echo $t['contact_desc']; ?></p>
    </section>
    <footer>
        &copy; 2025 Cacciatore International. <?php echo $t['rights']; ?>
    </footer>
</body>
</html>
