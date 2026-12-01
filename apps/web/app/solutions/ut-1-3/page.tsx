import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ContactForm } from '../../../components/contact-form';
import { PageShell } from '../../../components/page-shell';
import { getLocale } from '../../../lib/i18n-server';

const metadataCopy = {
  lv: {
    title: '1C Tirdzniecības vadība Latvijā — ieviešana | Avantime',
    description:
      '1C Tirdzniecības vadība vairumtirdzniecībai un mazumtirdzniecībai: pārdošana, iepirkumi, cenas, noliktava un norēķini. Ieviešana un atbalsts no Avantime.',
  },
  ru: {
    title: '1С:Управление торговлей в Латвии — внедрение | Avantime',
    description:
      '1С:Управление торговлей для оптовой и розничной торговли: продажи, закупки, цены, склад и расчёты. Внедрение и сопровождение от Avantime.',
  },
  en: {
    title: '1C Trade Management in Latvia — implementation | Avantime',
    description:
      '1C Trade Management for wholesale and retail: sales, purchasing, pricing, inventory and balances. Implementation and support by Avantime.',
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  return metadataCopy[await getLocale()];
}

const capabilities = [
  {
    title: 'Отвечайте клиенту сразу',
    question: 'Есть ли товар? Сколько стоит? Что уже зарезервировано?',
    text: 'Остатки, цены и заказы видны в одной программе. Менеджер подбирает товар, оформляет заказ и резервирует его прямо во время разговора, а статус заказа и график оплаты всегда под рукой.',
  },
  {
    title: 'Опт, розница и комиссия в одной системе',
    question: 'Продаёте со склада, через магазины и на комиссию?',
    text: 'Оптовые и розничные продажи, комиссионная торговля, коммерческие предложения и заказы оформляются в одной базе. Для розницы поддерживаются сканеры штрихкодов, дисконтные карты и оплата банковскими картами.',
  },
  {
    title: 'Покупайте то, что нужно продавать',
    question: 'Одного товара постоянно не хватает, другой месяцами занимает полки?',
    text: 'Закупки планируются с учётом заказов покупателей, текущих запасов и ожидаемых поступлений. Закупщик видит, что уже заказано у поставщиков и где требуется пополнение.',
  },
  {
    title: 'Знайте, что происходит на складе',
    question: 'Товар поступил, переместился, отгружен или возвращён?',
    text: 'Каждое движение отражается в системе: резервирование, перемещения между складами, серийные номера, наборы и инвентаризация. Остатки можно проверить по любому складу.',
  },
  {
    title: 'Цены и скидки по правилам',
    question: 'Оптовые и розничные цены, скидки и особые условия?',
    text: 'Типы цен, скидки и условия продаж настраиваются под вашу ценовую политику. Сотруднику проще оформить сделку правильно, а руководителю — контролировать маржу.',
  },
  {
    title: 'Несколько фирм и расчёты под контролем',
    question: 'Закупает одна компания, а продаёт другая?',
    text: 'Учёт нескольких юридических лиц ведётся в одной базе. Платёжный календарь, заявки на оплату и акты сверки помогают держать расчёты с клиентами и поставщиками в порядке, а отчёты — анализировать продажи и запасы.',
  },
];

const implementationSteps = [
  ['01', 'Изучаем процессы', 'Разбираемся, как вы продаёте, закупаете, храните товар и работаете с клиентами.'],
  ['02', 'Показываем и согласовываем', 'Демонстрируем «Управление торговлей» на ваших сценариях и определяем, что решается настройкой, а что требует доработки.'],
  ['03', 'Переносим и проверяем', 'Переносим справочники и остатки, в том числе из «1С:Торговля и склад 7.7», настраиваем обмен с бухгалтерией и проверяем рабочие сценарии.'],
  ['04', 'Обучаем и сопровождаем', 'Обучаем сотрудников, передаём инструкции и остаёмся на сопровождении после запуска: обновления, консультации и удалённая помощь.'],
];

const utPageCopy = {
  ru: {
    back: '← Все решения', label: '1С · Управление торговлей 1.3', hero: 'От первого заказа до отгрузки — всё под контролем', intro: 'Это латвийская версия конфигурации для оперативного учёта и управления торговой компанией: она создана на основе российской «1С:Управление торговлей» 10.3 и адаптирована к законодательству Латвии. Она связывает продажи, закупки, цены, склад и расчёты в одной программе — для оптовой, розничной и комиссионной торговли. Avantime, один из первых партнёров-франчайзи 1С в Латвии, более 25 лет настраивает систему под реальные процессы компаний.', demo: 'Посмотреть программу в работе', eyebrow: 'Возможности программы', capabilitiesTitle: 'Единые данные для менеджеров, закупщиков, склада и бухгалтерии', integrationEyebrow: 'Интеграции', integrationTitle: 'Торговля и бухгалтерия — без повторного ввода', integrationText: 'Avantime настраивает передачу данных из «Управления торговлей» в «1С:Бухгалтерию предприятия». Документы попадают в учёт по согласованным правилам, а каждый отдел продолжает работать в своей программе.', integrationExtra: 'Подключаем интернет-магазины, электронный документооборот и мобильную торговлю Agent+ для торговых представителей. Удалённые сотрудники могут работать через веб-клиент.', integrationDiagram: ['Единый контур', ['Продажи', 'Управление торговлей 1.3', 'Бухгалтерия и сервисы']], imageLabel: 'Открыть иллюстрацию «Управление торговлей 1.3» в полном размере', implementation: 'Внедрение', implementationTitle: 'Программа должна подходить вашей работе', implementationText: 'Кто-то продаёт со склада, кто-то закупает под заказ. Одним нужны индивидуальные цены, другим — несколько складов, юрлиц и большой ассортимент. Мы начинаем с ваших процессов.', next: 'Следующий шаг', nextTitle: 'Посмотрите, как это будет работать у вас', nextText: 'Расскажите, что сейчас отнимает больше всего времени: обработка заказов, закупки, склад или обмен с бухгалтерией. Покажем, как решить эту задачу в «Управлении торговлей» 1.3.', contact: 'Avantime · info@avantime.lv · +371 29268089', capabilities, steps: implementationSteps,
  },
  en: {
    back: '← All solutions', label: '1C · Trade Management 1.3', hero: 'From the first order to shipment — everything under control', intro: 'This is the Latvian version of the configuration for day-to-day operations and management of a trading company: it is based on the Russian 1C:Trade Management 10.3 and adapted to Latvian legislation. It connects sales, purchasing, pricing, inventory and balances in one system for wholesale, retail and consignment trade. Avantime, one of the first 1C franchise partners in Latvia, has spent more than 25 years adapting it to the way companies actually work.', demo: 'See the programme in action', eyebrow: 'Programme capabilities', capabilitiesTitle: 'One set of data for sales, purchasing, warehouse and accounting teams', integrationEyebrow: 'Integrations', integrationTitle: 'Trade and accounting without duplicate entry', integrationText: 'Avantime configures the transfer of data from Trade Management to 1C:Enterprise Accounting. Documents reach the books by agreed rules while each team keeps working in its own system.', integrationExtra: 'We connect online stores, electronic document exchange and Agent+ mobile sales for field representatives. Remote staff can work through the web client.', integrationDiagram: ['One connected environment', ['Sales', 'Trade Management 1.3', 'Accounting and services']], imageLabel: 'Open the Trade Management 1.3 illustration in full size', implementation: 'Implementation', implementationTitle: 'The programme should fit the way you work', implementationText: 'Some companies sell from stock, others purchase to order. Some need individual prices, others need several warehouses, legal entities and a large assortment. We start with your processes.', next: 'Next step', nextTitle: 'See how it can work for your business', nextText: 'Tell us what takes the most time today: order processing, purchasing, warehouse work or accounting exchange. We will show how Trade Management 1.3 can address it.', contact: 'Avantime · info@avantime.lv · +371 29268089', capabilities: [
      { title: 'Answer customers immediately', question: 'Is it in stock? What does it cost? What is reserved?', text: 'Stock, prices and orders are visible in one system. A manager selects products, creates an order and reserves it during the call, with order status and payment schedule always at hand.' },
      { title: 'Wholesale, retail and consignment in one system', question: 'Selling from stock, through shops and on consignment?', text: 'Wholesale and retail sales, consignment trade, quotations and orders are handled in one database. Retail supports barcode scanners, discount cards and bank card payments.' },
      { title: 'Purchase what you need to sell', question: 'One product is always missing while another sits on the shelf?', text: 'Plan purchasing using customer orders, current stock and expected deliveries. Buyers see what has been ordered from suppliers and where replenishment is needed.' },
      { title: 'Know what happens in the warehouse', question: 'Was the product received, moved, shipped or returned?', text: 'Every movement is recorded: reservations, transfers between warehouses, serial numbers, kits and stocktaking. Check stock for any warehouse.' },
      { title: 'Prices and discounts by the rules', question: 'Wholesale and retail prices, discounts and special terms?', text: 'Price types, discounts and sales terms are configured around your pricing policy, so staff create deals correctly and managers keep margins under control.' },
      { title: 'Several companies, balances under control', question: 'One company buys and another sells?', text: 'Several legal entities are managed in one database. A payment calendar, payment requests and reconciliation statements keep customer and supplier balances in order, and reports help analyse sales and stock.' },
    ], steps: [['01', 'Study processes', 'We review how you sell, purchase, store products and work with customers.'], ['02', 'Demonstrate and agree', 'We show Trade Management on your scenarios and define what is handled by settings and what needs customisation.'], ['03', 'Migrate and verify', 'We migrate reference data and balances, including from 1C:Trade and Warehouse 7.7, configure exchange with accounting and test real workflows.'], ['04', 'Train and support', 'We train your staff, hand over instructions and keep supporting you after go-live with updates, advice and remote assistance.']],
  },
  lv: {
    back: '← Visi risinājumi', label: '1C · Tirdzniecības vadība 1.3', hero: 'No pirmā pasūtījuma līdz nosūtīšanai — viss kontrolē', intro: 'Šī ir tirdzniecības uzņēmuma operatīvās uzskaites un vadības konfigurācijas Latvijas versija: tā izstrādāta uz Krievijas «1C:Tirdzniecības vadība» 10.3 bāzes un pielāgota Latvijas normatīvajiem aktiem. Tā savieno pārdošanu, iepirkumus, cenas, noliktavu un norēķinus vienā programmā — vairumtirdzniecībai, mazumtirdzniecībai un komisijas tirdzniecībai. Avantime, viens no pirmajiem 1C franšīzes partneriem Latvijā, jau vairāk nekā 25 gadus pielāgo sistēmu uzņēmumu faktiskajiem procesiem.', demo: 'Apskatīt programmu darbībā', eyebrow: 'Programmas iespējas', capabilitiesTitle: 'Vienoti dati pārdošanas, iepirkumu, noliktavas un grāmatvedības komandām', integrationEyebrow: 'Integrācijas', integrationTitle: 'Tirdzniecība un grāmatvedība bez atkārtotas ievades', integrationText: 'Avantime konfigurē datu nodošanu no Tirdzniecības vadības uz «1C:Uzņēmuma grāmatvedība». Dokumenti nonāk uzskaitē pēc saskaņotiem noteikumiem, bet katra nodaļa turpina strādāt savā programmā.', integrationExtra: 'Pieslēdzam interneta veikalus, elektronisko dokumentu apriti un mobilās tirdzniecības risinājumu Agent+ tirdzniecības pārstāvjiem. Attālinātie darbinieki var strādāt tīmekļa klientā.', integrationDiagram: ['Vienots kontūrs', ['Pārdošana', 'Tirdzniecības vadība 1.3', 'Grāmatvedība un servisi']], imageLabel: 'Atvērt Tirdzniecības vadības 1.3 ilustrāciju pilnā izmērā', implementation: 'Ieviešana', implementationTitle: 'Programmai jāatbilst jūsu darba veidam', implementationText: 'Daži uzņēmumi pārdod no noliktavas, citi iepērk pēc pasūtījuma. Vieniem vajadzīgas individuālas cenas, citiem — vairākas noliktavas, juridiskās personas un plašs sortiments. Mēs sākam ar jūsu procesiem.', next: 'Nākamais solis', nextTitle: 'Apskatīsim, kā tas darbosies jūsu uzņēmumā', nextText: 'Pastāstiet, kas šobrīd aizņem visvairāk laika: pasūtījumu apstrāde, iepirkumi, noliktava vai apmaiņa ar grāmatvedību. Parādīsim, kā šo uzdevumu risināt Tirdzniecības vadībā 1.3.', contact: 'Avantime · info@avantime.lv · +371 29268089', capabilities: [
      { title: 'Atbildiet klientam uzreiz', question: 'Vai prece ir pieejama? Cik tā maksā? Kas jau rezervēts?', text: 'Atlikumi, cenas un pasūtījumi redzami vienā programmā. Pārdevējs izvēlas preci, noformē pasūtījumu un rezervē to sarunas laikā, bet pasūtījuma statuss un maksājumu grafiks vienmēr ir pa rokai.' },
      { title: 'Vairumtirdzniecība, mazumtirdzniecība un komisija', question: 'Pārdodat no noliktavas, veikalos un ar komisiju?', text: 'Vairumtirdzniecība un mazumtirdzniecība, komisijas tirdzniecība, komerciālie piedāvājumi un pasūtījumi tiek noformēti vienā datubāzē. Mazumtirdzniecībai pieejami svītrkodu skeneri, atlaižu kartes un maksājumi ar bankas kartēm.' },
      { title: 'Iepērciet to, ko vajag pārdot', question: 'Vienas preces trūkst, bet cita mēnešiem aizņem plauktus?', text: 'Plānojiet iepirkumus pēc klientu pasūtījumiem, aktuālajiem atlikumiem un gaidāmajām piegādēm. Iepircējs redz, kas jau pasūtīts piegādātājiem un kur nepieciešama papildināšana.' },
      { title: 'Ziniet, kas notiek noliktavā', question: 'Prece saņemta, pārvietota, nosūtīta vai atgriezta?', text: 'Katra kustība tiek reģistrēta: rezervēšana, pārvietošana starp noliktavām, sērijas numuri, komplekti un inventarizācija. Atlikumus var pārbaudīt jebkurā noliktavā.' },
      { title: 'Cenas un atlaides pēc noteikumiem', question: 'Vairumtirdzniecības un mazumtirdzniecības cenas, atlaides un īpaši nosacījumi?', text: 'Cenu veidi, atlaides un pārdošanas nosacījumi tiek iestatīti atbilstoši jūsu cenu politikai, lai darbinieki noformētu darījumus pareizi, bet vadītāji kontrolētu peļņas normu.' },
      { title: 'Vairāki uzņēmumi un norēķinu kontrole', question: 'Iepērk viens uzņēmums, bet pārdod cits?', text: 'Vairāku juridisko personu uzskaite notiek vienā datubāzē. Maksājumu kalendārs, maksājumu pieprasījumi un salīdzināšanas akti palīdz uzturēt kārtībā norēķinus, bet pārskati — analizēt pārdošanu un krājumus.' },
    ], steps: [['01', 'Izpētām procesus', 'Analizējam, kā pārdodat, iepērkat, glabājat preces un strādājat ar klientiem.'], ['02', 'Parādām un saskaņojam', 'Demonstrējam Tirdzniecības vadību jūsu scenārijos un nosakām, ko atrisina iestatījumi un kam nepieciešami pielāgojumi.'], ['03', 'Pārceļam un pārbaudām', 'Pārnesam klasifikatorus un atlikumus, arī no 1C:Tirdzniecība un noliktava 7.7, konfigurējam apmaiņu ar grāmatvedību un pārbaudām darba scenārijus.'], ['04', 'Apmācām un uzturam', 'Apmācām darbiniekus, nododam instrukcijas un pēc palaišanas nodrošinām uzturēšanu: atjauninājumus, konsultācijas un attālinātu palīdzību.']],
  },
} as const;

const localizedOverview = {
  lv: {
    src: '/images/solution-cards/detailed-3d/01-trade-management.webp',
    alt: 'Detalizēta 3D ilustrācija tirdzniecības vadībai ar pārdošanu, precēm un noliktavu.',
  },
  ru: {
    src: '/images/solution-cards/detailed-3d/01-trade-management.webp',
    alt: 'Детальная 3D-иллюстрация управления торговлей: продажи, товары и склад.',
  },
  en: {
    src: '/images/solution-cards/detailed-3d/01-trade-management.webp',
    alt: 'Detailed 3D illustration of trade management with sales, goods and warehouse operations.',
  },
} as const;

export default async function TradeManagementPage() {
  const locale = await getLocale();
  const overview = localizedOverview[locale];
  const copy = JSON.parse(JSON.stringify(utPageCopy[locale]).replaceAll(' 1.3', '')) as (typeof utPageCopy)[typeof locale];
  const sectionLinks = locale === 'lv'
    ? [['#capabilities', 'Iespējas'], ['#integrations', 'Integrācijas'], ['#implementation', 'Ieviešana'], ['#contact', 'Kontakti']]
    : locale === 'en'
      ? [['#capabilities', 'Capabilities'], ['#integrations', 'Integrations'], ['#implementation', 'Implementation'], ['#contact', 'Contact']]
      : [['#capabilities', 'Возможности'], ['#integrations', 'Интеграции'], ['#implementation', 'Внедрение'], ['#contact', 'Контакты']];

  return (
    <PageShell>
      <main className="overflow-hidden bg-white text-slate-950">
        <section className="bg-slate-950 text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28">
            <p className="mt-10 text-sm font-black uppercase tracking-[0.2em] text-blue-300">
              {copy.label}
            </p>
            <h1 className="mt-5 max-w-5xl text-5xl font-black leading-[0.98] tracking-[-0.045em] sm:text-7xl">
              {copy.hero}
            </h1>
            <p className="mt-7 max-w-3xl text-xl leading-9 text-slate-300">
              {copy.intro}
            </p>
            <Link
              href="#contact"
              className="mt-9 inline-flex min-h-14 items-center justify-center rounded-full bg-blue-500 px-7 font-black text-white transition hover:bg-blue-400"
            >
              {copy.demo}
            </Link>
          </div>
        </section>

        <nav aria-label={locale === 'en' ? 'On this page' : locale === 'lv' ? 'Šajā lapā' : 'На странице'} className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3">
            {sectionLinks.map(([href, label]) => (
              <a key={href} href={href} className="shrink-0 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700">
                {label}
              </a>
            ))}
          </div>
        </nav>

        <section className="border-b border-slate-200 bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-6">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-950/10">
              <a
                href={overview.src}
                target="_blank"
                rel="noreferrer"
                aria-label={copy.imageLabel}
                className="absolute inset-0"
              >
                <Image
                  src={overview.src}
                  alt={overview.alt}
                  priority
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  fill
                  className="object-contain"
                />
              </a>
            </div>
          </div>
        </section>

        <section id="capabilities" className="bg-slate-50 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 className="section-title mt-4 max-w-4xl">{copy.capabilitiesTitle}</h2>
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {copy.capabilities.map((item, index) => (
                <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-7">
                  <span className="text-sm font-black tracking-[0.18em] text-blue-600">
                    0{index + 1}
                  </span>
                  <h3 className="mt-6 text-2xl font-black tracking-tight">{item.title}</h3>
                  <p className="mt-4 font-bold leading-7 text-slate-800">{item.question}</p>
                  <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="integrations" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow">{copy.integrationEyebrow}</p>
              <h2 className="section-title mt-4">{copy.integrationTitle}</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">{copy.integrationText}</p>
              <p className="mt-5 text-lg leading-8 text-slate-600">{copy.integrationExtra}</p>
            </div>
            <div className="rounded-3xl bg-slate-950 p-8 text-white">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">{copy.integrationDiagram[0]}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:items-center">
                {copy.integrationDiagram[1].map((item, index) => (
                  <div key={item} className="rounded-2xl bg-white/10 p-5 text-center font-black">
                    {item}
                    {index < 2 && <span className="mt-3 block text-cyan-300">↔</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="implementation" className="bg-slate-950 py-20 text-white sm:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-cyan-300">{copy.implementation}</p>
            <h2 className="mt-4 max-w-4xl text-4xl font-black tracking-[-0.035em] sm:text-5xl">
              {copy.implementationTitle}
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {copy.implementationText}
            </p>
            <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2 lg:grid-cols-4">
              {copy.steps.map(([number, title, text]) => (
                <article key={number} className="bg-slate-950 p-7">
                  <span className="text-sm font-black text-blue-300">{number}</span>
                  <h3 className="mt-6 text-xl font-black">{title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-blue-50 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="eyebrow">{copy.next}</p>
              <h2 className="section-title mt-4">{copy.nextTitle}</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">{copy.nextText}</p>
              <p className="mt-8 text-lg font-black text-slate-900">{copy.contact}</p>
            </div>
            <ContactForm locale={locale} />
          </div>
        </section>
      </main>
    </PageShell>
  );
}
