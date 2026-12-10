/* Wilson's America Today: all station content.
   Rooms are 1570 x 883. A card lights up either an object slot (obj: letter, see slots.js)
   or a wall area (spot: [x, y, w, h]).
   Meter values run 0 to 100, where higher is always better for that meter. */
window.LAB = {
  title: "Wilson's America Today",
  question: "Progress for whom?",
  stations: [

  /* ------------------------------------------------------------------ 1 */
  {
    id: "shopnow", n: 1, name: "ShopNow", reform: "Federal Trade Commission Act, 1914",
    color: "#ff5a36", icon: "S",
    roomNow: "A modern living room drawn as a flat ink and color print: a laptop, a parcel and a bottle of gummies on the table.",
    roomOld: "The same room as a 1913 parlor: a mail-order catalog, a wrapped parcel, medicine bottles and an oil lamp.",
    notify: { app: "ShopNow", text: "Your MIRACLE Gummies arrived! Leave a 5-star review and get $10 off your next order." },
    cards: [
      { yr: "1913 · The catalog is the internet", h: "Shopping by mail", obj: "C",
        p: `In 1913 most Americans still lived on farms or in small towns far from big stores. They shopped from thick mail-order catalogs from companies like Sears, Roebuck and Montgomery Ward, filled with shoes, stoves, tools, medicine and even kits to build a whole house. You picked from a picture and a description. You had no way to see the product, compare it or read what other buyers thought.` },
      { yr: "January 1, 1913 · Parcel Post", h: "Packages to every door", obj: "A",
        p: `On New Year's Day 1913, the U.S. Post Office started Parcel Post, delivering packages to homes, even on remote farms. Before that, many families had to pick up orders in town or pay private express companies. Orders exploded almost overnight. Mail order became the "online shopping" of its day, and so did its problem: you had to trust the seller's word.` },
      { yr: "1900s · Cures in a bottle", h: "Patent medicines", obj: "B",
        p: `Bottled "patent medicines" promised to cure everything from cancer to baldness. Ads were full of glowing testimonials from "satisfied customers," some of them invented. Many cures were mostly alcohol, and some contained opium, morphine or cocaine. Mrs. Winslow's Soothing Syrup, sold to calm teething babies, contained morphine.` },
      { yr: "1905 to 1906 · The muckrakers strike", h: `"The Great American Fraud"`, obj: "B",
        p: `Journalist Samuel Hopkins Adams exposed patent medicines in a 1905 series in Collier's magazine. Public anger helped pass the Pure Food and Drug Act of 1906, which required labels to list dangerous ingredients like alcohol and morphine. But the law said almost nothing about advertising, so sellers could keep making wild promises in their ads.` },
      { yr: "September 1914 · Wilson acts", h: "The Federal Trade Commission", obj: "C",
        p: `Wilson's "New Freedom" promised to protect fair competition so small businesses had a chance against giants. In 1914 he signed the Federal Trade Commission Act, creating a five-member commission to investigate companies and order them to stop "unfair methods of competition." For the first time, a permanent federal agency was watching how businesses behaved.` },
      { yr: "The catch · and what changed", h: "Protecting competitors, or shoppers?", obj: "D",
        p: `The FTC was built to protect businesses from unfair rivals, not to protect shoppers. In 1931 the Supreme Court ruled the FTC could not stop ads for Marmola weight-loss pills unless they hurt competing companies. Congress fixed that in 1938, letting the FTC stop "deceptive acts" that fool consumers. In 2024 the FTC banned fake reviews and paying people for positive ones.` }
    ],
    d1: {
      html: `<div class="prod"><img src="assets/shopnow/thumb.jpg" alt=""><div><b>MIRACLE Slim Gummies</b><span class="stars">★★★★★ 4.9</span> (12,408)<br>$39.99</div></div>
        <div class="claim">"Melt 10 lbs in 10 days. No diet. No exercise."</div>
        <div class="rv"><span class="stars">★★★★★</span> <i>Verified buyer</i><br>"Life changing!!! Best gummies ever"</div>
        <div class="rv"><span class="stars">★★★★★</span> <i>Verified buyer</i><br>"Life changing! Best gummies ever!!"</div>`,
      q: "Get $10 off for a 5-star review. You haven't tried them yet.",
      options: [
        { t: "Post 5 stars and take the $10", r: "You saved $10 and added one more 5-star review to 12,408. Notice the two reviews above say almost the same thing?" },
        { t: "Wait, try them, then review honestly", r: "Honest, but you skipped the deal. Most buyers take it, which is why the rating stays at 4.9." },
        { t: "Report the offer to ShopNow", r: "ShopNow thanks you. Then nothing happens. One report does not move a company with 12,000 reviews." }
      ]
    },
    gov: {
      who: "the FTC", btn: "Open the FTC case file",
      bridge: "Thousands of shoppers did what you just did. You are the federal government. What should it do?",
      stamp: "FEDERAL TRADE COMMISSION · CASE FILE",
      h: "You are the FTC. What do you do about MIRACLE Gummies?",
      facts: [["8,900", "of 12,408 reviews were posted for $10 off"], ["0", "studies backing \"10 lbs in 10 days\""], ["12", "employees. A big fine could close the company"]],
      meters: ["Shoppers protected", "Fair to honest sellers", "Freedom for business"],
      options: [
        { t: "Fine them", s: "Penalties of more than $50,000 per fake review", m: [95, 40, 20], r: "Shoppers are protected and other sellers get the message, but a 12-person company could go bankrupt." },
        { t: "Order them to stop", s: "Delete paid reviews and stop the deal, no fine", m: [70, 70, 60], r: "The fake reviews disappear, but the company keeps the money it already made from them." },
        { t: "Require a disclosure", s: "Paid reviews must say \"received $10 off\"", m: [45, 75, 80], r: "Shoppers can see which reviews were paid, but most people never read the fine print." },
        { t: "Do nothing", s: "Let buyers beware and decide for themselves", m: [10, 30, 100], r: "Business stays free and cheap to run, but shoppers keep getting fooled, and honest sellers lose to the cheaters." }
      ],
      real: "Since October 2024, the FTC's rule bans buying fake reviews and offering rewards for reviews that must be positive. Companies can face civil penalties for each violation. In 1914, Wilson's FTC could not have touched this case: it only covered unfair competition, not fooling shoppers.",
      line: "As the FTC I chose: {gov}.", ask: "I chose it because..."
    },
    discuss: ["The 1914 FTC protected businesses from unfair rivals. Why might lawmakers have cared more about competitors than shoppers?", "Is a fake review today more like a patent medicine ad or less? Explain."]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: "payday", n: 2, name: "PayDay", reform: "16th Amendment and the income tax, 1913",
    color: "#2e7d5b", icon: "$",
    roomNow: "A fast-food break room: a work cap, a paystub, a tablet schedule and a soda on the table.",
    roomOld: "The same spot in 1913, a factory pay office: a cap and badge, a pay envelope with coins, a ledger and an inkwell, with a time clock on the wall.",
    notify: { app: "PayDay", text: "Your first paycheck is here. You earned $180.00. Deposit: $166.23." },
    cards: [
      { yr: "1913 · Payday at the mill", h: "Cash in an envelope", obj: "B",
        p: `In 1913 a factory worker lined up at the pay window on Saturday and got cash in a small envelope. Nothing was taken out for the federal government. Most workers earned well under $1,000 a year, and no federal law taxed what they earned. So how did Washington pay its bills?` },
      { yr: "Before 1913 · Who paid for the government", h: "A tax hidden in prices", spot: [29, 29, 454, 464],
        p: `The government lived on tariffs, which are taxes on imported goods, and on taxes on alcohol and tobacco. You never saw a bill. The tax was folded into the price of a coat, a tool or a bag of sugar. A family that spent everything it earned felt it most.` },
      { yr: "1894 to 1895 · Struck down", h: "The Court says no", obj: "C",
        p: `Congress passed an income tax in 1894, aimed at the wealthy. A year later the Supreme Court struck it down in Pollock v. Farmers' Loan and Trust. Reformers decided the only way past the Court was to change the Constitution itself.` },
      { yr: "February 1913 · Ratified", h: "The 16th Amendment", spot: [690, 83, 190, 397],
        p: `After four years of state votes, the 16th Amendment was ratified in February 1913, one month before Wilson took office. It gave Congress the power to tax incomes. Wilson made it the first big job of his presidency.` },
      { yr: "October 3, 1913 · Wilson signs", h: "One percent", obj: "D",
        p: `On October 3, 1913 Wilson signed the new tax into law. It took 1 percent of income above $3,000 for a single person and $4,000 for a couple. The very richest paid up to 7 percent. Only about 3 in 100 Americans owed anything.` },
      { yr: "1917 to today · Then it grew", h: "From the few to almost everyone", obj: "A",
        p: `The worker with this cap paid nothing in 1913. War changed that. Rates jumped during World War I, and during World War II the tax reached most workers and began coming straight out of paychecks. Today rates run from 10 to 37 percent, and the first $16,100 a single person earns is not taxed.` }
    ],
    d1: {
      html: `<div class="pb"><div class="kv"><span>Gross pay</span><b>$180.00</b></div><div class="kv"><span>Social Security</span><span>-$11.16</span></div><div class="kv"><span>Medicare</span><span>-$2.61</span></div><div class="kv"><span>Federal income tax</span><span>-$0.00</span></div><div class="kv tot"><span>Deposit</span><span>$166.23</span></div>
        <div class="bub">Manager: Please finish your W-4 so we know how much federal income tax to hold back from each check. You'll earn about $6,000 this year.</div></div>`,
      q: "How do you fill out your W-4?",
      options: [
        { t: "Mark me \"exempt\"", r: "Bigger checks now. That is legal only if you owed no income tax last year and expect to owe none this year. At about $6,000, you won't." },
        { t: "Standard withholding", r: "Smaller checks. Because you earn too little to owe tax, you get the money back as a refund next spring, but only if you file a return." },
        { t: "Withhold extra", r: "The smallest checks and the biggest refund. It works like a savings account that pays you no interest." },
        { t: "Ask a parent first", r: "Slower, but smart. If someone claims you as a dependent on their taxes, the rules for you change." }
      ],
      after: "Notice: Social Security and Medicare, about $14 of this check, come out no matter what you choose."
    },
    gov: {
      who: "Congress", btn: "Open the bill on Congress's desk",
      bridge: "Now go back to 1913. Congress just cut tariffs and needs new money. You decide how to raise it.",
      stamp: "U.S. CONGRESS · REVENUE BILL, 1913",
      h: "You are Congress. How should the government raise its money?",
      facts: [["About half", "of federal money came from tariffs before the cut"], ["Feb. 1913", "the 16th Amendment lets Congress tax incomes"], ["Most", "workers earn under $1,000 a year"]],
      meters: ["Money raised", "Easy on low earners", "Simple to collect"],
      options: [
        { t: "Flat tax", s: "Everyone pays 2 percent of income", m: [85, 20, 50], r: "It raises a lot, but a mill worker pays the same share as a millionaire, and millions of new taxpayers must be tracked." },
        { t: "Graduated tax", s: "Only high incomes pay, and the richest pay the highest rate", m: [50, 85, 20], r: "Workers pay nothing, but the government depends on a small group of rich taxpayers and needs a new agency to check their records." },
        { t: "Raise tariffs again", s: "The tax stays hidden in prices", m: [50, 20, 85], r: "Easy to collect at the docks, but everyone pays it at the store, and the poorest families feel it most." },
        { t: "National sales tax", s: "A few cents on every purchase", m: [85, 20, 85], r: "It raises money quickly, but a family that spends every dollar pays tax on every dollar." }
      ],
      real: "In 1913 Congress chose the graduated tax and left about 97 of every 100 Americans out of it. Two world wars later, nearly every worker paid income tax, taken straight from each paycheck.",
      line: "To fund the government I chose: {gov}.", ask: "It asks the most from..."
    },
    discuss: ["Why did reformers think an income tax was fairer than tariffs?", "The 1913 tax reached 3 percent of Americans. Today it reaches most workers. Is that progress? For whom?"]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: "mybank", n: 3, name: "MyBank", reform: "Federal Reserve Act, 1913",
    color: "#3b5ba5", icon: "M",
    roomNow: "A car dealership office: car keys, a loan form on a clipboard, a computer showing interest rates, a calculator and a toy car.",
    roomOld: "The same spot in 1913, a small-town bank: a ring of keys, a passbook, a brass teller window, an adding machine and a money bag, with a vault door on the wall.",
    notify: { app: "MyBank Auto", text: "You're pre-approved! Drive today for $252 a month." },
    cards: [
      { yr: "1913 · Saving money", h: "Your money in a little book", obj: "B",
        p: `In 1913 your savings were a handwritten line in a passbook. The bank did not keep your cash in the vault. It lent most of it to farmers and shopkeepers. If the bank failed, your money was gone. No government insurance stood behind it.` },
      { yr: "October 1907 · The Panic", h: "The run", obj: "C",
        p: `In October 1907 a scheme to corner copper stock collapsed. Frightened customers lined up to pull their money out of banks tied to the schemers. On October 22 the Knickerbocker Trust, one of the largest in New York, closed its doors. Panic spread across the country.` },
      { yr: "1907 · No central bank", h: "One man with the keys", obj: "A",
        p: `The United States was the only major financial power with no central bank. So the country turned to one private banker, J.P. Morgan. His team read each bank's books and decided who got a loan and who was left to fail. It worked. It also frightened people.` },
      { yr: "1908 to 1912 · The debate", h: "Who should hold the power?", obj: "D",
        p: `Everyone agreed the system needed fixing. A plan written with leading bankers put bankers in charge. Critics said that handed too much power to Wall Street. Wilson insisted that the public, through the government, must have oversight.` },
      { yr: "December 23, 1913 · Wilson signs", h: "The Federal Reserve", spot: [540, 140, 280, 260],
        p: `On December 23, 1913 Wilson signed the Federal Reserve Act. It was a compromise: up to twelve regional banks spread across the country, watched by a board in Washington appointed by the president. A sound bank short on cash could now borrow in an emergency.` },
      { yr: "1930s to today · Did it work?", h: "Not right away", obj: "E",
        p: `Thousands of banks still failed in the Great Depression, and Congress added deposit insurance in 1933. Today the Federal Reserve's choices reach your phone. When it moves interest rates, the cost of a car loan moves too.` }
    ],
    d1: {
      html: `<div class="pb"><div class="car">2019 sedan · 61,000 miles</div><div class="kv"><span>Price</span><b>$14,000</b></div><div class="kv"><span>Loan rate</span><span>9% a year</span></div><div class="kv"><span>You have saved</span><span>$1,200</span></div>
        <div class="bub">Same car, same rate. The longer the loan, the lower the payment, and the more you pay in total.</div></div>`,
      q: "Which deal do you take?",
      options: [
        { t: "72-month loan · $252/mo", r: "Easy monthly payments, but you pay about $4,200 in interest and still owe money six years from now." },
        { t: "36-month loan · $445/mo", r: "Tight every month, but you pay about $2,000 in interest and own the car in three years." },
        { t: "Buy an $8,000 car instead", r: "A smaller loan and less interest. The car is older, and repairs may cost more." },
        { t: "Wait and save for a year", r: "No car now. Next year you can put more money down, if rates don't rise first." }
      ]
    },
    gov: {
      who: "the Federal Reserve", btn: "Open the Federal Reserve case file",
      bridge: "Your loan depends on banks staying open. Now a bank is in trouble, and you are the Federal Reserve.",
      stamp: "FEDERAL RESERVE · EMERGENCY FILE",
      h: "A run on Harbor Bank. What do you do?",
      facts: [["$40 billion", "pulled out of Harbor Bank in one day, after a rumor online"], ["$250,000", "insured per person at each bank"], ["9 in 10", "Harbor dollars sit in accounts above that limit"]],
      meters: ["Savers protected", "Low cost to the public", "Banks stay careful"],
      options: [
        { t: "Let it fail", s: "Insurance covers each account up to $250,000", m: [20, 85, 85], r: "Banks learn that mistakes cost them, but businesses with big accounts lose money and may miss payroll. Other banks could face runs next." },
        { t: "Lend emergency cash", s: "Loans backed by Harbor's sound assets", m: [50, 50, 50], r: "This is the job the Fed was created for in 1913. It works if Harbor is short on cash but not truly broke." },
        { t: "Guarantee every dollar", s: "Every account is made whole, insured or not", m: [85, 20, 20], r: "The run stops, but banks may take bigger risks if they expect to be rescued, and the public carries the risk." },
        { t: "Ask big banks to rescue it", s: "Private bankers organize the fix", m: [50, 85, 50], r: "No public money, but private bankers decide which banks live and which die, just as in 1907." }
      ],
      real: "In 1907 there was no Federal Reserve, so a private rescue was the only tool and J.P. Morgan ran it. In March 2023, when Silicon Valley Bank faced a run like this one, the government protected every deposit and the Federal Reserve opened emergency lending. The bank's owners lost their investment.",
      line: "When the bank run hit I chose: {gov}.", ask: "The risk I accepted was..."
    },
    discuss: ["In 1913 who did reformers fear more: bankers or the government? Why?", "Is it fair to protect deposits above the insured limit? Who benefits most?"]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: "workerhub", n: 4, name: "WorkerHub", reform: "Clayton Antitrust Act, 1914",
    color: "#c8781f", icon: "W",
    roomNow: "A warehouse break area: a hard hat on a safety vest, a barcode scanner, a flyer, a picket sign and a water bottle.",
    roomOld: "The same spot in 1913, a union hall beside a textile mill: a work apron and cap, a weaving shuttle, handbills and a bell, a rolled banner and a lunch pail.",
    notify: { app: "WorkerHub", text: "Dani (night shift): A few of us are signing union cards. You in?" },
    cards: [
      { yr: "1913 · The mill next door", h: "Strength in numbers", obj: "B",
        p: `Through that window is a textile mill. In 1913 mill hands worked ten hours or more a day, six days a week, among fast machines and cotton dust. One worker who asked for better pay could simply be replaced. So workers looked for strength in numbers.` },
      { yr: "1913 · The union hall", h: "Strikes and boycotts", obj: "C",
        p: `This room is where they met. A union let workers bargain as a group. If talks failed, they could strike, which means stop working together, or boycott, which means urge the public not to buy from the company. Owners fought both.` },
      { yr: "1890 to 1908 · A law turned around", h: "Antitrust aimed at workers", obj: "D",
        p: `Congress passed the Sherman Antitrust Act in 1890 to break up giant business monopolies. Instead, courts often used it against unions. In the Danbury Hatters case of 1908, the Supreme Court ruled that a union boycott broke the law. Judges also issued orders, called injunctions, to shut strikes down.` },
      { yr: "October 1914 · Wilson signs", h: "New rules for big business", spot: [664, 197, 245, 176],
        p: `In 1914 Wilson signed the Clayton Antitrust Act. It named specific unfair practices: charging different buyers different prices to crush a rival, forcing stores to refuse a competitor's goods, buying up competitors to kill competition, and seating the same people on the boards of rival companies.` },
      { yr: "1914 · Labor's promise", h: `"Not a commodity"`, obj: "A",
        p: `The Clayton Act also spoke about workers. It said, "the labor of a human being is not a commodity or article of commerce." It limited injunctions against peaceful strikes. Union leader Samuel Gompers called it labor's Magna Carta.` },
      { yr: "1921 to today · The catch", h: "A promise that didn't hold", obj: "E",
        p: `In 1921 the Supreme Court read the law narrowly, and judges kept stopping strikes for more than ten years. Real protection came in 1932, under a different law. One part of the Clayton Act never faded. The government still uses it to challenge mergers.` }
    ],
    d1: {
      html: `<div class="pb"><div class="bub">Dani: Night shift got cut to 4 breaks a week. If enough of us sign cards, we get a vote on a union.</div><div class="bub">Dani: Meeting Thursday after shift. You in?</div>
        <div class="kv"><span>You've worked here</span><b>3 months</b></div><div class="kv"><span>Union dues (if it forms)</span><span>about $15/wk</span></div></div>`,
      q: "What do you tell Dani?",
      options: [
        { t: "Sign the card", r: "You add your name. If enough workers sign, everyone votes on whether to form a union. Federal law protects your right to organize." },
        { t: "Go to the meeting first", r: "You learn what a union would cost in dues and what it might win before you decide." },
        { t: "Say no thanks", r: "Nothing changes for you. The law protects the choice not to join, too." },
        { t: "Ask your manager about it", r: "You hear the company's side, and the company learns that organizing has started." }
      ]
    },
    gov: {
      who: "the government", btn: "Open the merger case file",
      bridge: "Workers bargain harder when employers compete for them. Now your employer wants to swallow its rival, and you are the government.",
      stamp: "ANTITRUST DIVISION · MERGER REVIEW",
      h: "MegaShip wants to buy QuickBox. What do you do?",
      facts: [["2 to 1", "big warehouse employers left in the region if it goes through"], ["61%", "of the region's warehouse jobs would be at one company"], ["$1.20", "an hour: the raise QuickBox gave last year to win workers"]],
      meters: ["Low prices for shoppers", "Workers' bargaining power", "Freedom for business"],
      options: [
        { t: "Approve the merger", s: "Let the companies combine", m: [45, 20, 85], r: "The company may save money and cut prices, or it may raise them once its rival is gone. Workers lose the second employer bidding for them." },
        { t: "Approve, but sell 50 warehouses", s: "A third company buys them and competes", m: [50, 50, 50], r: "Competition survives on paper, but the buyer may be too small to keep up." },
        { t: "Block the merger", s: "Sue under the Clayton Act", m: [85, 85, 20], r: "Two employers keep competing for shoppers and workers, but the companies say they lose savings that could have lowered prices." },
        { t: "Approve, then watch for 3 years", s: "Check prices and wages after", m: [50, 20, 85], r: "Business moves fast, but once the companies combine, it is very hard to pull them apart again." }
      ],
      real: "In December 2024 a federal court blocked the $24.6 billion merger of the grocery chains Kroger and Albertsons. The government argued that shoppers would pay more and that union workers would lose the benefit of two employers competing for their labor. The law it used was the Clayton Act of 1914.",
      line: "On the MegaShip merger I chose: {gov}.", ask: "The people it protects most are..."
    },
    discuss: ["Why did Gompers call the Clayton Act labor's Magna Carta, and why was he disappointed?", "How can a merger between two companies hurt workers, not just shoppers?"]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: "imports", n: 5, name: "Imports", reform: "Underwood Tariff, 1913",
    color: "#b3261e", icon: "%",
    roomNow: "A big-box store aisle: sneakers on a shoebox, a phone box, a TV box, a bike helmet and a price tag, with a container port through the window.",
    roomOld: "The same spot in 1913, a dry-goods store: boots on a box, a wool blanket, a sugar sack and coffee tin, a hat box and a counter bell, with a harbor through the window.",
    notify: { app: "CartPal", text: "Price alert: the sneakers in your cart went from $60 to $75." },
    cards: [
      { yr: "1913 · The harbor", h: "At the dock", spot: [29, 29, 454, 464],
        p: `Those ships carry goods from other countries. Before a crate could leave the dock in 1913, a customs officer collected a tariff, which is a tax on imported goods. For most of American history, tariffs were the main way the federal government paid its bills.` },
      { yr: "1913 · Protection", h: "A wall around factories", obj: "A",
        p: `Tariffs did a second job. A tax on foreign boots made them cost more, so shoppers bought American boots instead. Factory owners and many workers wanted that protection. In 1913 the average tariff added about 40 percent to the price of taxed imports.` },
      { yr: "1913 · The hidden cost", h: "Who really pays?", obj: "C",
        p: `The importer paid the tax at the dock, then added it to the price. So did the shopkeeper. The family at the counter paid in the end. With foreign rivals priced out, American companies could charge more too. Critics called the tariff "the mother of trusts."` },
      { yr: "April 8, 1913 · A first since 1800", h: "Wilson goes to Congress", obj: "E",
        p: `One month after taking office, Wilson did something no president had done since John Adams. He went to the Capitol and spoke to Congress in person. His subject was the tariff. He wanted it cut, and he wanted it done fast.` },
      { yr: "October 3, 1913 · Wilson signs", h: "The Underwood Tariff", obj: "B",
        p: `In October 1913 Wilson signed it. The average rate fell from about 40 percent to about 26 percent. Raw wool, iron ore, steel rails and farm machinery came in with no tariff at all. To replace the lost money, the same law created the income tax.` },
      { yr: "1914 to today · The catch", h: "Never settled", obj: "D",
        p: `Nobody got a clean test. World War I broke out the next summer and scrambled world trade. In the 1920s Congress raised tariffs again. The argument in this store, cheap goods against protected jobs, has never been settled.` }
    ],
    d1: {
      html: `<div class="pb"><div class="kv"><span>Imported sneakers</span><b><s>$60</s> $75</b></div><div class="bub">A new 25% tariff on imported shoes just took effect.</div>
        <div class="kv"><span>American-made pair</span><span>$95</span></div><div class="kv"><span>Used pair, good shape</span><span>$30</span></div></div>`,
      q: "What do you do?",
      options: [
        { t: "Buy the imported pair · $75", r: "You pay $15 more than last week. The $15 goes to the government, collected when the shoes came in." },
        { t: "Buy American-made · $95", r: "You pay the most. The money supports a factory in this country." },
        { t: "Buy used · $30", r: "You pay the least. No factory anywhere makes a sale." },
        { t: "Wait", r: "You keep your money and your old shoes, for now." }
      ]
    },
    gov: {
      who: "Congress", btn: "Open the tariff bill",
      bridge: "Millions of shoppers just made the choice you made. Now you write the rule. You are Congress.",
      stamp: "U.S. CONGRESS · TARIFF SCHEDULE",
      h: "Set the tariff on imported shoes.",
      facts: [["$60", "imported sneakers with no tariff"], ["$95", "the American-made pair"], ["3", "shoe factories left in our state"]],
      meters: ["Low prices for shoppers", "Factory jobs protected", "Money for the government"],
      options: [
        { t: "No tariff", s: "Shoes come in free", m: [85, 20, 5], r: "The cheapest shoes, and no money for the government. The last factories in the state may close." },
        { t: "Low tariff, 10%", s: "Mainly to raise money", m: [50, 20, 50], r: "Prices rise a little and the government collects steady money, but it barely helps the factories." },
        { t: "High tariff, 40%", s: "To protect factories", m: [20, 85, 50], r: "Factories get breathing room, but every family pays more for shoes, and fewer imports mean less money collected." },
        { t: "Match each country", s: "Tax their shoes as much as they tax ours", m: [50, 50, 20], r: "It may push other countries to lower their tariffs, or start a back-and-forth that raises prices everywhere." }
      ],
      after: "One more thing: other countries can answer a tariff with tariffs of their own, which hurts American farmers and factories that sell abroad.",
      real: "In 1913 Congress moved toward the low tariff and made up the money with an income tax. Within ten years it moved back. Americans have swung between these choices for more than 200 years.",
      line: "I set the shoe tariff at: {gov}.", ask: "The people who gain and the people who pay are..."
    },
    discuss: ["Who gained and who lost when Wilson cut the tariff in 1913?", "Why did the Underwood Tariff and the income tax have to pass together?"]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: "leftout", n: 6, name: "Who was left out?", reform: "Federal segregation, 1913", finale: true,
    color: "#172033", icon: "F",
    roomNow: "A federal office: an ID badge, a laptop showing an application, a desk nameplate, a stack of folders and a coffee mug, with open cubicles through the doorway and the Capitol through the window.",
    roomOld: "The same office in 1913: a rolled petition, an application form on a stand, a brass nameplate, ledgers, a teacup and an inkwell. Through the doorway, desks stand behind a wooden screen.",
    notify: { app: "FedIntern", text: "Reminder: your application for a federal summer internship is due Friday." },
    cards: [
      { yr: "Before 1913 · A federal clerk", h: "A good job", obj: "C",
        p: `In 1913 a government desk in Washington was one of the best jobs a Black American could get. Clerks were hired by exam, not by connections. The pay was steady. Black and white clerks worked in the same rooms and could rise through the same ranks.` },
      { yr: "April 11, 1913 · The cabinet meeting", h: "The screen", spot: [1087, 91, 386, 656],
        p: `Five weeks into Wilson's presidency, Postmaster General Albert Burleson brought the cabinet a plan to separate workers by race. Wilson let it go ahead. By the end of the year, Black employees in several departments worked behind screens or in separate rooms, with separate lunchrooms and restrooms.` },
      { yr: "1913 to 1914 · Careers cut short", h: "More than a seat", obj: "D",
        p: `Segregation was not only about where people sat. Black employees were assigned to lower jobs or moved into divisions that were about to be shut down. Years of work toward a promotion could disappear with one transfer.` },
      { yr: "Wilson years · The photograph", h: "A new line on the form", obj: "B",
        p: `Look at the corner of this form. The government began requiring a photograph with every application for a federal job. An exam score could not show an applicant's race. A photograph could. The rule lasted until 1940.` },
      { yr: "1913 to 1914 · The protest", h: "People fought back", obj: "A",
        p: `The NAACP organized protests. Newspaper editor William Monroe Trotter led a delegation into the White House to confront the president. Wilson said the policy was meant to reduce "friction." The meeting ended in a shouting match, and Trotter was ordered out.` },
      { yr: "1913 to 1921 · Both are true", h: "Progress for whom?", obj: "D",
        p: `In two years Wilson's government rewrote the rules for taxes, banks, big business and trade. The same government took opportunity away from Black workers who had earned it. Both are true. Your last job is to decide what that means.` }
    ],
    facts: [
      "Black clerks had been hired by exam and promoted alongside white clerks.",
      "In 1913 Black federal workers were moved behind screens and into separate rooms, lunchrooms and restrooms.",
      "Black employees were moved to lower jobs or to divisions about to close.",
      "Federal job applications began to require a photograph, a rule that lasted until 1940.",
      "Wilson told protesters segregation would reduce \"friction,\" and ordered Trotter out of the White House.",
      "The same government that segregated its workers also passed the income tax, the Federal Reserve, the FTC and the Clayton Act."
    ],
    form1913: [
      { t: "Name", r: "Every job application still asks for your name." },
      { t: "Home address", r: "Still asked, so the employer can reach you." },
      { t: "Date of birth", r: "Still asked, to check age rules for the job." },
      { t: "Examination applied for: Clerk", r: "Federal jobs still use tests and ratings to rank applicants." },
      { t: "Schooling", r: "Still asked. Your internship form has it too." },
      { t: "Photograph of applicant", ok: true, r: "Right. A photograph let hiring officials see an applicant's race before anyone met them. Federal law now bans hiring by race, and today's federal job applications do not ask for a photo." },
      { t: "Signature", r: "Still required. You sign to swear your answers are true." }
    ],
    starts: ["A reformer who made the economy fairer.", "A reformer whose progress reached only some Americans.", "A president who moved the country backward on equal rights.", ""],
    epilogue: "In 2020 Princeton University, where Wilson had been president before entering politics, removed his name from its school of public policy because of his record on segregation. Other places kept his name. Historians still argue over how to weigh his record.",
    discuss: ["Can a president be a reformer and also move the country backward? Use two stations as evidence.", "Look at your receipt. Which of Wilson's reforms reached the most Americans, and which reached the fewest?"]
  }
  ]
};
