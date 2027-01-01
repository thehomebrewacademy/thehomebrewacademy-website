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
      'By choosing OK you confirm that you own the ' + BOOKS[book] + '.';
  }
  // Ask, and unlock on a yes. Returns true when the book is unlocked.
  function askUnlock(book) { if (!BOOKS[book]) return false; if (owns(book)) return true; if (!window.confirm(confirmText(book))) return false; setOwned(book, true); return true; }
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
  // Report a problem: opens the person's own mail with what is needed to look into it. The link shows once there is an address
  var REPORT_TO = '';
  function report() { if (!REPORT_TO) return; var where = (document.querySelector('.tab.on, .tab-btn.on, [aria-selected="true"]') || {}).textContent || document.title, body = 'What happened:\n\n\nWhat you were doing:\n\n\nWhat you expected:\n\n\n(Leave the lines below. They help find the problem.)\nVersion ' + (window.HBA_VERSION || '?') + '\nPage: ' + String(where).trim() + '\nScreen: ' + window.innerWidth + ' x ' + window.innerHeight + '\nBrowser: ' + navigator.userAgent; window.location.href = 'mailto:' + REPORT_TO + '?subject=' + encodeURIComponent('Proving Grounds: a problem') + '&body=' + encodeURIComponent(body); }
  document.addEventListener('DOMContentLoaded', function () { var l = document.getElementById('report-link'); if (l && REPORT_TO) l.hidden = false; });
  window.HBA_LEGAL = {AGENT: AGENT, report: report, REPORT_TO: REPORT_TO, BOOKS: BOOKS, ATTRIBUTION: ATTRIBUTION, DISCLAIMER: DISCLAIMER, CONTENT_POLICY: CONTENT_POLICY, owned: owned, owns: owns, setOwned: setOwned, confirmText: confirmText, askUnlock: askUnlock, show: show};
})();
