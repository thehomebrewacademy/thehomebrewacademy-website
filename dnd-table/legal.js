// Copyright (c) 2025-2026 The Homebrew Academy. All rights reserved. See COPYRIGHT.md. SRD 5.2.1 content is CC BY 4.0.
// The Proving Grounds' legal notices, and which rulebooks this computer's user says they own.
// The program ships the System Reference Document 5.2.1 (CC BY 4.0). Rules from other books are kept locked,
// with no book text, until the person says they own that book. It is an honor system: we only help people
// use what they own.
(function () {
  var OWN_KEY = 'hba-books-owned';
  var BOOKS = {phb: "Player's Handbook (2024)", dmg: "Dungeon Master's Guide (2024)", mm: "Monster Manual (2024)"};
  var ATTRIBUTION = 'This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode. The rule for squeezing through a small space comes from the System Reference Document 5.1 ("SRD 5.1") by Wizards of the Coast LLC, under the same license.';
  var DISCLAIMER = 'The Proving Grounds is independent, unofficial content by The Homebrew Academy, compatible with fifth edition. It is not affiliated with, approved or endorsed by the publisher of the System Reference Document. The program, its code and The Homebrew Academy\'s own content are copyright The Homebrew Academy. (The attribution above is the only one the SRD\'s license asks for, so we give no other.)';
  var CONTENT_POLICY = 'Use only content you own. The Proving Grounds comes with the free System Reference Document. Its Content Packs, uploads and book unlocks exist for one reason: to help you play with books and homebrew you have the right to use. We do not support, allow or help with using content you do not own, and we will not be part of piracy of any kind. Do not upload, unlock, share or ask an AI to code material from a book you do not own. By uploading or unlocking anything, you confirm that you own it or have the right to use it, and you take full responsibility for it. Nothing you upload is sent to us: it stays in your browser, and it is shared only when you choose to share it with your own table.';
  // Who takes copyright claims: the same as in the U.S. Copyright Office's directory (DMCA-1091765) and on ../copyright.html. Change all three together
  var AGENT = {name: 'Collin Wise', lines: ['The Homebrew Academy', '848 Cleveland Street', 'Beloit, WI 53511'], phone: '414-808-5111', email: 'collin@thehomebrewacademy.com', page: 'https://thehomebrewacademy.com/copyright.html'};
  function ls(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function owned() { try { var a = JSON.parse(ls(OWN_KEY) || '[]'); return Array.isArray(a) ? a.filter(function (b) { return BOOKS[b]; }) : []; } catch (e) { return []; } }
  function owns(book) { return owned().indexOf(book) >= 0; }
  function setOwned(book, on) { if (!BOOKS[book]) return; var a = owned().filter(function (b) { return b !== book; }); if (on) a.push(book); try { window.localStorage.setItem(OWN_KEY, JSON.stringify(a)); } catch (e) {} }
  // The question asked before a book is unlocked: strongly worded, on purpose
  function confirmText(book) {
    return 'Unlock the ' + BOOKS[book] + ' rules?\n\nOnly unlock this if you personally own a copy of the ' + BOOKS[book] + ' (print or digital).\n\n' +
      'The Proving Grounds exists to help you use what you own. We do not support using content you do not own, and we will not be part of piracy of any kind.\n\n' +
      'What you get: the book\'s rules show in Rules with short summaries in our own words. The rules play exactly the same. To see the book\'s own wording, upload the rules from your copy as a Content Pack.\n\n' +
      'By choosing Yes you confirm that you own the ' + BOOKS[book] + '.';
  }
  // Ask, and unlock on a yes. Returns true when the book is unlocked.
  function askUnlock(book) { if (!BOOKS[book]) return Promise.resolve(false); if (owns(book)) return Promise.resolve(true); return window.askBox(confirmText(book)).then(function (ok) { if (ok) setOwned(book, true); return ok; }); } // answers with a promise
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function linkify(t) { return esc(t).replace(/https:\/\/[^\s,)]+[^\s,.)]/g, function (u) { return '<a href="' + u + '" target="_blank" rel="noopener">' + u + '</a>'; }); }
  // A plain dialog with every notice: works in any page (no framework needed)
  function show() {
    var old = document.getElementById('hba-legal'); if (old) old.remove();
    var o = document.createElement('div'); o.id = 'hba-legal'; o.setAttribute('data-testid', 'legal-dialog');
    o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
    var box = '<style>#hba-legal a{color:#e8c96a}</style><div style="max-width:640px;max-height:85vh;overflow:auto;background:#16202b;color:#e8e0d0;border:1px solid #c9a25a;border-radius:10px;padding:18px 20px;font:14px/1.5 Georgia,serif">' +
      '<h2 style="margin:0 0 10px;color:#c9a25a;font-size:18px">Legal</h2>' +
      '<h3 style="margin:12px 0 4px;font-size:15px;color:#c9a25a">Use only content you own</h3><p style="margin:0">' + esc(CONTENT_POLICY) + '</p>' +
      '<h3 style="margin:12px 0 4px;font-size:15px;color:#c9a25a">System Reference Document 5.2.1</h3><p style="margin:0" data-testid="legal-attribution">' + linkify(ATTRIBUTION) + '</p>' +
      '<h3 style="margin:12px 0 4px;font-size:15px;color:#c9a25a">Not official</h3><p style="margin:0">' + esc(DISCLAIMER) + '</p>' +
      '<h3 style="margin:12px 0 4px;font-size:15px;color:#c9a25a">Copyright claims</h3><p style="margin:0" data-testid="legal-agent">If something here uses your work without permission, contact our designated agent:<br>' + [AGENT.name].concat(AGENT.lines).map(esc).join('<br>') + '<br>Phone: ' + esc(AGENT.phone) + '<br>Email: <a href="mailto:' + AGENT.email + '?subject=Copyright%20claim">' + esc(AGENT.email) + '</a><br><a href="' + AGENT.page + '" target="_blank" rel="noopener">What to send</a></p>' +
      '<h3 style="margin:12px 0 4px;font-size:15px;color:#c9a25a">Books unlocked on this computer</h3><p style="margin:0">' + (owned().length ? owned().map(function (b) { return esc(BOOKS[b]); }).join(', ') + '. To lock one again, use the Rules section in DM Controls.' : 'None. Rules from other books stay locked until you confirm you own the book.') + '</p>' +
      '<div style="text-align:right;margin-top:14px"><button type="button" data-testid="legal-close" style="background:#c9a25a;color:#16202b;border:0;border-radius:6px;padding:6px 16px;font:600 14px Georgia,serif;cursor:pointer">Close</button></div></div>';
    o.innerHTML = box;
    o.addEventListener('click', function (e) { if (e.target === o || (e.target.getAttribute && e.target.getAttribute('data-testid') === 'legal-close')) o.remove(); });
    document.body.appendChild(o);
  }
  // Report a problem: a small form. It is mailed to us by FormSubmit (formsubmit.co), which needs no account; the address is never shown on the page.
  // REPORT_TO: the address, or the code FormSubmit gives for it once it is confirmed (put the code here then, so the address isn't in the page's code either)
  var REPORT_TO = 'collin@thehomebrewacademy.com', PLACES = ['Character Builder', 'Combat Resolver: the sheet', 'Combat Resolver: combat and rolls', 'The map: playing', 'The map: building', 'Spells', 'Monsters', 'Items and gear', 'Content Packs', 'Playing together online', 'On a phone', 'A rule is wrong', 'Something else'];
  function report() {
    var old = document.getElementById('hba-report'); if (old) old.remove();
    var page = (document.querySelector('.tab.on, .tab-btn.on, [aria-selected="true"]') || {}).textContent || document.title, o = document.createElement('div'), F = 'display:block;width:100%;box-sizing:border-box;margin:4px 0 12px;background:#0f1923;color:#f0f0f0;border:1px solid #5b7086;border-radius:6px;padding:8px 10px;font:15px Inter,sans-serif';
    o.id = 'hba-report'; o.setAttribute('data-testid', 'report-box'); o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
    o.innerHTML = '<form style="width:100%;max-width:480px;max-height:88vh;overflow:auto;box-sizing:border-box;background:#16202b;color:#e8e0d0;border:1px solid #c9a25a;border-radius:10px;padding:18px 20px;font:15px/1.5 Inter,sans-serif"><h2 style="margin:0 0 12px;color:#c9a25a;font:600 19px Georgia,serif">Report a problem</h2>' +
      '<label>Where is it?<select name="where" data-testid="report-where" style="' + F + '">' + PLACES.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('') + '</select></label>' +
      '<label>What happened?<textarea name="what" data-testid="report-what" required rows="4" maxlength="4000" style="' + F + '"></textarea></label>' +
      '<label>What did you expect?<textarea name="wanted" data-testid="report-wanted" rows="2" maxlength="2000" style="' + F + '"></textarea></label>' +
      '<label>Your email, if you want an answer<input name="email" type="email" data-testid="report-email" maxlength="200" style="' + F + '"></label><input name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">' +
      '<div data-testid="report-say" role="status" style="min-height:1.5em;font-size:13.5px;opacity:.9">Sent with it: the version, your browser and your screen size.</div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px"><button type="button" data-testid="report-cancel" style="background:transparent;color:#ede4d3;border:1px solid #5b7086;border-radius:6px;padding:7px 16px;font:600 14px Inter,sans-serif;cursor:pointer">Cancel</button><button type="submit" data-testid="report-send" style="background:#c9a25a;color:#16202b;border:0;border-radius:6px;padding:7px 18px;font:600 14px Inter,sans-serif;cursor:pointer">Send</button></div></form>';
    var f = o.firstChild, say = f.querySelector('[role=status]'), send = f.querySelector('[type=submit]'), cancel = f.querySelector('[data-testid=report-cancel]');
    cancel.onclick = function () { o.remove(); }; o.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Escape') o.remove(); });
    f.onsubmit = function (e) { e.preventDefault(); if (f.elements._honey.value || !f.elements.what.value.trim()) return; send.disabled = true; say.textContent = 'Sending...';
      var v = {_subject: 'Proving Grounds: ' + f.elements.where.value, _template: 'table', 'Where': f.elements.where.value, 'What happened': f.elements.what.value.trim(), 'What they expected': f.elements.wanted.value.trim() || '(not said)', 'Version': String(window.HBA_VERSION || '?'), 'Page': String(page).trim().slice(0, 80), 'Screen': window.innerWidth + ' x ' + window.innerHeight, 'Browser': navigator.userAgent}; if (f.elements.email.value.trim()) v.email = f.elements.email.value.trim();
      fetch('https://formsubmit.co/ajax/' + REPORT_TO, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(v)}).then(function (r) { return r.json(); }).then(function (r) { if (String(r.success) !== 'true') throw new Error(r.message || ''); say.textContent = 'Sent. Thank you!'; send.style.display = 'none'; cancel.textContent = 'Close'; })
        .catch(function () { send.disabled = false; say.textContent = 'It did not go through. Check your connection and send it again. What you wrote is still here.'; }); };
    document.body.appendChild(o); f.elements.where.focus();
  }
  document.addEventListener('DOMContentLoaded', function () { var l = document.getElementById('report-link'); if (l && REPORT_TO) l.hidden = false; });
  window.HBA_LEGAL = {AGENT: AGENT, report: report, REPORT_TO: REPORT_TO, BOOKS: BOOKS, ATTRIBUTION: ATTRIBUTION, DISCLAIMER: DISCLAIMER, CONTENT_POLICY: CONTENT_POLICY, owned: owned, owns: owns, setOwned: setOwned, confirmText: confirmText, askUnlock: askUnlock, show: show};
})();
