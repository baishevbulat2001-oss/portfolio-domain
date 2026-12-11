(() => {
  const STORAGE_KEY = 'portfolio-language';
  const button = document.querySelector('.ce-language');
  const story = document.querySelector('.ce-story');
  const toc = document.querySelector('.ce-toc');
  if (!story || !toc) return;

  const caseId = document.body.dataset.caseId;
  const originalStory = story.innerHTML;
  const originalToc = toc.innerHTML;
  const originalTitle = document.title;

  const hvalaFigure = (selector, alt, caption) => {
    if (caseId !== 'hvala') return '';
    const figure = story.querySelector(selector).cloneNode(true);
    figure.querySelector('img').alt = alt;
    if (caption) figure.querySelector('figcaption').textContent = caption;
    figure.querySelectorAll('[data-case-en]').forEach((label) => {
      label.textContent = label.dataset.caseEn;
    });
    return figure.outerHTML;
  };

  const englishCases = {
    lakopay: {
      title: 'Restoring trust in IPS payments at Lakopay — product case study',
      toc: [['overview', 'Overview'], ['trust', 'Problem'], ['reconstruction', 'Data'], ['gap', 'Research'], ['model', 'Model'], ['waiting', 'Solution'], ['receipt', 'Post-payment'], ['partners', 'Partners'], ['impact', 'Impact']],
      story: `
        <header class="ce-intro" id="overview" data-case-section><span class="ce-kicker">Lakopay · FinTech · IPS</span><h1 class="ce-title">Restoring trust in IPS payments at Lakopay</h1><p class="ce-lead">A redesign of the payment journey across Lakopay, the banking app, and IPS — from an unclear <code>Timeout</code> to transparent states and safe recovery.</p><div class="ce-role-contribution"><div><span class="ce-meta-heading">Role</span><p>Product Designer</p></div><div><span class="ce-meta-heading">Scope</span><p>Research, payment-state model reconstruction, payment-flow UX, recovery scenarios, partner integration, UI design, and specifications</p></div></div></header>
        <section class="ce-section" id="trust" data-case-section><span class="ce-section-label">01 · Problem</span><h2>A payment users could not trust</h2><p>Lakopay enables purchases through Serbia's IPS instant-payment system. A customer selects a bank in the browser, confirms the operation in the banking app, and returns to Lakopay for the result.</p><p>In reality, more than half of real transactions ended with <code>Timeout</code>. The status did not explain where the payment had stopped, whether money had been debited, or what to do next. Customers did not know whether to wait or pay again; merchants did not know whether they could release the goods.</p></section>
        <section class="ce-section" id="reconstruction" data-case-section><span class="ce-section-label">02 · Data</span><h2>Reconstructing the real process</h2><p>There was no documentation connecting the user journey to technical states, so I started by reconstructing the system.</p><p>I combined 14 transaction exports and 109 technical log files. After excluding test operations, 946 real payments remained: 433 successful, 500 with <code>Timeout</code>, and 13 refunds.</p><p>Successful operations received bank code <code>00</code>. In 22 cases it was preceded by intermediate code <code>82</code>. Every timed-out transaction remained at <code>82</code> without a final confirmation in the available history.</p><p>A successful operation was confirmed in a median of 28.5 seconds. A transaction ending in <code>Timeout</code> was checked for about 13.5 minutes.</p><div class="ce-metrics"><div class="ce-metric"><strong>946</strong><span>real payments</span></div><div class="ce-metric"><strong>500</strong><span>Timeout operations</span></div><div class="ce-metric"><strong>28.5 sec</strong><span>median successful confirmation</span></div></div></section>
        <section class="ce-section" id="gap" data-case-section><span class="ce-section-label">03 · Research</span><h2>The gap between browser and bank</h2><p>I ran seven customer interviews, five interviews with merchants, and eight tests across four banking apps.</p><p>Customers did not always expect another app to open. The bank showed a legal recipient name that could differ from the store name, and some participants stayed in the banking app after confirming.</p><p>Merchants faced the reverse problem: a customer could show a successful bank screen before the point of sale received final confirmation. A repeated attempt could solve an interface problem while creating a financial one.</p><div class="ce-metrics"><div class="ce-metric"><strong>7</strong><span>customer interviews</span></div><div class="ce-metric"><strong>5</strong><span>merchant interviews</span></div><div class="ce-metric"><strong>8</strong><span>tests across four banks</span></div></div></section>
        <section class="ce-section" id="model" data-case-section><span class="ce-section-label">04 · Model</span><h2>One model for every state</h2><p>The old interface treated payment as almost binary. The real process contained more stages.</p><p class="ce-highlight">Bank selected → redirect completed → user returned → status checking → confirmed / cancelled / expired / unknown</p><p>For every state we documented what Lakopay knew, what the bank knew, what buyers and merchants should see, whether another attempt was safe, and which analytics event should be sent.</p><p>This became one source of truth for design, engineering, and analytics.</p></section>
        <section class="ce-section" id="waiting" data-case-section><span class="ce-section-label">05 · Solution</span><h2>Waiting that does not look like an error</h2><p>Before leaving for the bank, customers saw the amount, trading name, and legal recipient. The primary action named the next step: <strong>Open Raiffeisen Bank</strong>.</p><p class="ce-highlight">Checking the bank confirmation. Do not pay again.</p><p>The amount, merchant, and selected bank stayed visible. Lakopay kept checking automatically and displayed a transaction number. A new payment remained unavailable until the previous one reached a final state.</p><p>Bank-not-opened, unconfirmed, and unknown-result states received different explanations and recovery actions. No state ended in a dead end.</p></section>
        <section class="ce-section" id="receipt" data-case-section><span class="ce-section-label">06 · Post-payment</span><h2>Receipt first, reward second</h2><p>The old success screen immediately shifted attention to a partner reward. After moving through several systems, users first needed certainty about the payment.</p><p>The new screen began with a digital receipt: merchant, amount, date and time, transaction number, and final status. The reward moved below as an optional continuation.</p></section>
        <section class="ce-section" id="partners" data-case-section><span class="ce-section-label">07 · Partners</span><h2>One payment language for partners</h2><p>The same flow could open in a browser, inside a partner WebView, or from Telegram or a merchant app. Partners could customize brand elements but could not hide the amount, legal recipient, status, or duplicate-payment warning.</p><p class="ce-highlight"><code>success</code> · <code>pending</code> · <code>cancelled</code> · <code>expired</code> · <code>unknown</code></p><p>The same names were used in the interface, analytics, integration documentation, and partner communication.</p></section>
        <section class="ce-section" id="impact" data-case-section><span class="ce-section-label">08 · Impact</span><h2>Impact</h2><p>Seven of eight usability-test participants correctly explained what would happen after selecting a bank. All eight understood that they should not pay again while a payment was <code>pending</code>.</p><p>The pilot launched across two retail chains and four banking apps. During the first four weeks:</p><div class="ce-metrics"><div class="ce-metric"><strong>−38%</strong><span>duplicate transactions for one basket</span></div><div class="ce-metric"><strong>−24%</strong><span>lost-payment support requests</span></div><div class="ce-metric"><strong>62% → 73%</strong><span>returned from the bank and waited for a final status</span></div></div><p>Overall payment success still depended on banks and IPS, so it could not be attributed to the interface alone. The main outcome was a measurable journey across three systems, with clear waiting, safe recovery, and a next action for every state.</p></section>`
    },
    hvala: {
      title: 'Hvala tipping checkout — product case study',
      toc: [['overview', 'Overview'], ['product', 'Product'], ['problem', 'Problem'], ['experiments', 'Previous experiments'], ['discovery', 'Discovery'], ['design', 'Solution'], ['validation', 'Validation'], ['impact', 'Impact']],
      story: `
        <header class="ce-intro" id="overview" data-case-section>
          <span class="ce-kicker">Hvala.tips · FinTech</span>
          <h1 class="ce-title">Hvala tipping checkout</h1>
          <div class="ce-role-contribution" aria-label="Contribution and team">
            <div><span class="ce-meta-heading">Contribution</span><p>Funnel analysis, UX research, payment-flow design, and hypothesis validation.</p></div>
            <div><span class="ce-meta-heading">Team</span><p>PM and developers</p></div>
          </div>
        </header>
        <section class="ce-section" id="product" data-case-section><span class="ce-section-label">01 · Product</span><h2>About the product</h2><p>Hvala.tips lets restaurant guests leave cashless tips at the table via QR code or at the counter via NFC Cube. A guest selects a staff member, chooses an amount, and pays by card, Apple Pay, or Google Pay.</p><p>The flow varies by venue: guests may tip a specific employee, choose from a team, or rate the service first. Regardless of the scenario, tipping happens after the main bill has been paid, so even a small doubt can interrupt the payment.</p></section>
        <section class="ce-section" id="problem" data-case-section><span class="ce-section-label">02 · Problem</span><h2>Problem</h2><p>Guests reached checkout after paying at the venue, when they wanted to leave a tip quickly and move on. Instead of one short action, they faced four required fields, a fee decision, and several payment methods.</p><p>Many did not complete the payment. Only 68.4% of created payments succeeded, while guests who left earlier were absent from transaction analytics.</p><p>Low completion was already a known business problem. The team had shortened the flow, but without an end-to-end funnel it could not see the full scale of loss or identify which changes actually affected the result.</p>
          ${hvalaFigure(".ce-old-flow--cover", "Original Hvala.tips checkout before the redesign", "FLOW BEFORE")}
        </section>
        <section class="ce-section" id="experiments" data-case-section><span class="ce-section-label">03 · Previous experiments</span><h2>What the team had already changed</h2><p>The team reduced required fields from four to two and made Apple Pay and Google Pay available on the page. The share of successful created payments rose from 68.4% to 78.2%, but this only described users who had already created a payment.</p><p>Guests who opened checkout and left before payment creation were invisible. The team could measure payment completion but not the full journey from opening the page to completing the transaction.</p></section>
        <section class="ce-section" id="discovery" data-case-section><span class="ce-section-label">04 · Discovery</span><h2>Finding the loss before payment creation</h2><p>I combined transaction analysis, an end-to-end funnel, competitor research, and six moderated usability sessions.</p><h3>Transactions showed only half the story</h3><p>I merged 17 exports covering four months and removed overlaps. The final dataset contained <strong>1,560 payment attempts</strong>: 1,160 successful, 367 unfinished, and 33 declined.</p><p>Together with developers, I introduced four events:</p><p class="ce-highlight">Checkout opened → Amount selected → Payment created → Payment completed</p><div class="ce-table-wrap"><table class="ce-table"><thead><tr><th>Stage</th><th>Sessions</th><th>Step conversion</th></tr></thead><tbody><tr><td>Checkout opened</td><td>166</td><td>—</td></tr><tr><td>Amount selected</td><td>89</td><td>53.6%</td></tr><tr><td>Payment created</td><td>77</td><td>86.5%</td></tr><tr><td>Payment completed</td><td>69</td><td>89.6%</td></tr></tbody></table></div><p>The largest loss happened before amount selection, not in payment processing.</p>
          <h3>Competitor comparison</h3>
          ${hvalaFigure(".ce-benchmark-visual", "Comparison of the EasyTip, sunday, and TiPJAR tipping flows")}
          <h3>Usability tests explained the hesitation</h3><p>Users struggled to understand the fee and questioned why email was required. These recurring signals shaped the first prototype.</p></section>
        <section class="ce-section" id="design" data-case-section>
          <span class="ce-section-label">05 · Solution</span><h2>Solution</h2>
          <h3>1. Show the total and the payout</h3>
          <p>I kept the recipient, tip amount, fee, and final total visible. The payment summary shows what the guest pays and what the employee receives in both fee options.</p>
          ${hvalaFigure(".ce-solution-export", "Payment Summary with and without the guest covering the fee")}
          <h3>2. Explain the required details</h3>
          <p>I explained why the payment provider needs the guest’s name and email, and placed the available payment methods after the final total and required details.</p>
          ${hvalaFigure(".ce-details-export", "Required checkout details and payment options")}
          <h3>3. Separate feedback from tipping</h3>
          <p>Guests can leave feedback without paying a tip. Each flow has its own confirmation, so submitting a review is clearly distinct from completing payment.</p>
          ${hvalaFigure(".ce-feedback-export", "Old rating screen and the redesigned standalone feedback flow")}
          <h3>4. Confirm successful payment</h3>
          <p>Once the provider confirms payment, the guest sees a digital receipt with the tip, fee, employee payout, and payment method.</p>
          ${hvalaFigure(".ce-completion-export", "Successful payment confirmation and digital receipt")}
        </section>
        <section class="ce-section" id="validation" data-case-section><span class="ce-section-label">06 · Validation</span><h2>Testing comprehension before release</h2><p>The prototype was checked against the main risks: whether users understood the total charge and employee payout, whether required fields felt justified, and whether the next action remained clear throughout the flow.</p></section>
        <section class="ce-section" id="impact" data-case-section><span class="ce-section-label">07 · Impact</span><h2>Visibility across the full funnel</h2><p>The team gained a complete measurement model from checkout opening to successful payment and a prioritized redesign direction grounded in behavioral data and usability evidence.</p><div class="ce-metrics"><div class="ce-metric"><strong>1,560</strong><span>payment attempts analyzed</span></div><div class="ce-metric"><strong>41.6%</strong><span>sessions completing the full journey</span></div><div class="ce-metric"><strong>4</strong><span>end-to-end funnel events</span></div></div><p>Field testing in a venue became the next step: verify whether showing a staff member's role and workplace helps guests choose the right person faster.</p></section>`
    },
    system: { title: 'NDA — product case study' }
  };

  const buildToc = (items) => `<strong>Contents</strong>${items.map(([id, label], index) => `<a href="#${id}"${index === 0 ? ' class="is-active"' : ''}>${label}</a>`).join('')}`;

  const applyLanguage = (lang) => {
    const value = lang === 'en' ? 'en' : 'ru';
    document.documentElement.lang = value;
    localStorage.setItem(STORAGE_KEY, value);
    const translation = englishCases[caseId];
    if (value === 'en' && translation?.story) {
      story.innerHTML = translation.story;
      toc.innerHTML = buildToc(translation.toc);
    } else {
      story.innerHTML = originalStory;
      toc.innerHTML = originalToc;
    }
    document.title = value === 'en' && translation ? translation.title : originalTitle;

    const labels = value === 'en' ? '[data-case-en]' : '[data-case-ru][data-case-en]';
    document.querySelectorAll(labels).forEach((node) => {
      node.textContent = node.dataset[value === 'en' ? 'caseEn' : 'caseRu'];
    });
    if (value === 'en') {
      story.querySelectorAll('[data-case-en-alt]').forEach((image) => {
        image.alt = image.dataset.caseEnAlt;
      });
    }

    button?.classList.toggle('is-en', value === 'en');
    button?.setAttribute('aria-pressed', String(value === 'en'));
    button?.setAttribute('aria-label', value === 'ru' ? 'Switch to English' : 'Переключить на русский');
    window.dispatchEvent(new CustomEvent('portfolio:languagechange', { detail: { lang: value } }));
  };

  button?.addEventListener('click', () => applyLanguage(document.documentElement.lang === 'en' ? 'ru' : 'en'));
  applyLanguage(localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ru');
})();
