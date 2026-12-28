/* Calculators, quick quizzes and the contents highlighter used on guides and blog posts. */
(function () {
  var money = function (n) { return (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var whole = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var pct = function (n) { return n.toFixed(2).replace(/\.?0+$/, '') + '%'; };
  var x = function (n) { return n.toFixed(2) + 'x'; };
  var bad = 'bad', ok = 'ok';

  // Each function gets the input values and returns [outputs in order, message, mood], or null when it cannot calculate.
  var calcs = {
    roas: function (v) {
      if (!v.spend) return null;
      var r = v.revenue / v.spend;
      return [[x(r), money(r), pct(r * 100)], 'Every $1 of ads came back as ' + money(r) + ' in sales. Whether that is profit depends on your margin.', r >= 1 ? ok : bad];
    },
    breakeven: function (v) {
      if (!v.price) return null;
      var left = v.price - v.product - v.ship - v.other;
      if (left <= 0) return [['None', money(left), pct(left / v.price * 100)], 'This order loses money before you pay for a single ad. Fix the price or the costs first.', bad];
      var be = v.price / left;
      return [[x(be), money(left), pct(left / v.price * 100)], 'Above ' + x(be) + ' you make money on the first order. Below it, you are paying to ship products.', ok];
    },
    profit: function (v) {
      if (!v.orders) return null;
      var aov = v.revenue / v.orders;
      var before = v.revenue - v.cogs - v.ship - v.fees - v.returns, left = before - v.ads;
      return [[money(left), money(left / v.orders), money(before / v.orders)], left >= 0 ? 'You kept ' + money(left / v.orders) + ' of every ' + money(aov) + ' order. Fixed costs like rent and salaries still come out of this.' : 'You paid ' + money(-left / v.orders) + ' for the pleasure of shipping each order. Time to look at price, costs or ad targets.', left >= 0 ? ok : bad];
    },
    aov: function (v) {
      if (!v.orders) return null;
      var a = v.revenue / v.orders, extra = v.lift * v.orders;
      return [[money(a), money(a + v.lift), money(extra)], 'Adding ' + money(v.lift) + ' to each order would bring in ' + money(extra) + ' more from the same ' + whole(v.orders) + ' orders.', ok];
    },
    cvr: function (v) {
      if (!v.sessions || v.orders > v.sessions) return null;
      var c = v.orders / v.sessions * 100, extra = v.sessions * 0.005;
      return [[pct(c), v.orders ? '1 in ' + whole(v.sessions / v.orders) : 'None yet', '+' + whole(extra)], 'Half a percentage point more would mean ' + whole(extra) + ' extra orders from the same traffic.', ok];
    },
    fbcost: function (v) {
      if (!v.cpm || !v.ctr || !v.cvr) return null;
      var imp = v.budget / v.cpm * 1000, clicks = imp * v.ctr / 100, orders = clicks * v.cvr / 100;
      var cpc = clicks ? v.budget / clicks : 0, cpa = orders ? v.budget / orders : 0;
      return [[whole(imp), whole(clicks), money(cpc), orders < 10 ? orders.toFixed(1) : whole(orders), money(cpa)], orders < 1 ? 'This budget is unlikely to buy a full order at these rates. Test with more, or improve the click and conversion rates.' : 'At these rates you need to make more than ' + money(cpa) + ' per order before ads to come out ahead.', orders < 1 ? bad : ok];
    },
    repeat: function (v) {
      if (!v.customers || v.repeat > v.customers) return null;
      var r = v.repeat / v.customers * 100;
      return [[pct(r), whole(v.customers - v.repeat), '+' + whole(v.customers * 0.05)], 'Lifting this by five points would mean ' + whole(v.customers * 0.05) + ' more people buying again.', ok];
    }
  };

  document.querySelectorAll('.ed-calc').forEach(function (box) {
    var fn = calcs[box.getAttribute('data-calc')];
    if (!fn) return;
    var inputs = box.querySelectorAll('input'), outs = box.querySelectorAll('.out strong'), say = box.querySelector('.say');
    function run() {
      var v = {}, valid = true;
      inputs.forEach(function (i) {
        var n = parseFloat(i.value);
        if (!isFinite(n) || n < 0) valid = false;
        v[i.name] = n;
      });
      var res = valid ? fn(v) : null;
      outs.forEach(function (o, i) { o.textContent = res ? res[0][i] : '\u2013'; });
      say.textContent = res ? res[1] : 'Fill in every box with a number of zero or more. Orders cannot be higher than visits or customers.';
      say.setAttribute('data-mood', res ? res[2] : bad);
    }
    box.addEventListener('input', run);
    run();
  });

  document.querySelectorAll('.ed-quiz').forEach(function (box) {
    var out = box.querySelector('.a'), buttons = box.querySelectorAll('button');
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        buttons.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        out.hidden = false;
        out.innerHTML = box.querySelector('template[data-for="' + b.getAttribute('data-a') + '"]').innerHTML;
      });
    });
  });

  var links = document.querySelectorAll('.ed-toc a');
  if (links.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('on', l.hash === '#' + e.target.id); });
      });
    }, { rootMargin: '-15% 0px -70% 0px' });
    links.forEach(function (l) { var h = document.getElementById(l.hash.slice(1)); if (h) io.observe(h); });
  }
})();
