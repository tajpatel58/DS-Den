/**
 * Dragons' Den team sync — paste into the responses spreadsheet's Apps Script.
 *
 * Copies the team names (the options of the form's multiple-choice questions)
 * into a "Teams" tab, so the Den website can show every team at 0 votes
 * before anyone has voted. Runs every minute once installed, so renaming a
 * team in the form shows up on the website within about a minute.
 *
 * Setup: Extensions > Apps Script, paste this file, save, then choose
 * "installTrigger" in the function menu and click Run (approve the access
 * prompt the first time).
 */

/** Reads the linked form's options and writes them to the "Teams" tab. */
function syncTeams() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const formUrl = ss.getFormUrl();
  if (!formUrl) throw new Error('This spreadsheet is not linked to a Google Form.');

  const form = FormApp.openByUrl(formUrl);
  const names = [];
  form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).forEach(function (item) {
    item.asMultipleChoiceItem().getChoices().forEach(function (choice) {
      const name = String(choice.getValue()).trim();
      if (name && names.indexOf(name) === -1) names.push(name);
    });
  });

  // Keep the Teams tab last so the form responses stay the first tab.
  let sheet = ss.getSheetByName('Teams');
  if (!sheet) sheet = ss.insertSheet('Teams', ss.getNumSheets());

  const current = sheet.getDataRange().getValues().slice(1).map(function (r) { return String(r[0]); });
  if (current.join('\n') === names.join('\n')) return; // nothing changed

  sheet.clearContents();
  sheet.getRange(1, 1).setValue('Team');
  if (names.length) sheet.getRange(2, 1, names.length, 1).setValues(names.map(function (n) { return [n]; }));
}

/** Run once: syncs now and keeps syncing every minute. */
function installTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'syncTeams') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('syncTeams').timeBased().everyMinutes(1).create();
  syncTeams();
}
