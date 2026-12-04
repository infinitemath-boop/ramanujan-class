# Test Batch e-mails: one-time setup (about 5 minutes)

After this, the Test Batch mails go out by themselves:

- **Reminder with the syllabus**, 24 hours and 8 hours before each paper opens (6:30 PM the day before, 10:30 AM on the test day), to every active student in *CSIR NET Foundation Course* and *CSIR NET TEST BATCH 2026*.
- **Personal SWOT report** to every student who attempted a paper, at 10:00 AM the next day, when the answer key opens and the rank list is final.
- **A short summary to you** each time mail is sent, listing who got it (and anyone with no e-mail on file).

Do every step signed in as **infinitemath@ramanujanclass.org**, the same account that runs the class-videos script. It can already read the app's database.

## 1. Create the script

1. Go to **script.google.com** and click **New project**. Name it *Ramanujan Test Batch Mail*.
2. Delete everything in `Code.gs`. Paste in all of **TestBatchMailer.gs** and click **Save**.
3. Click the gear (**Project Settings**) and tick **Show "appsscript.json" manifest file in editor**.
4. Back in the **Editor**, open `appsscript.json`. Replace its contents with **appsscript-testbatch-mail.json** from this folder, then click **Save**.

## 2. Check it first (optional, sends nothing to students)

1. Pick the function **dryRun** and click **Run**. Allow the permissions (if Google says the app isn't verified, click **Advanced**, then **Go to Ramanujan Test Batch Mail**, then **Allow**; it is your own script).
2. The log lists what is due now and which students would get it.
3. To see the mails yourself, run **sendSamplesToMe**: one reminder and one SWOT report come to the infinitemath inbox only.

## 3. Start it

Pick the function **setup** and click **Run**. The log ends with **Ready** and the number of students. From now on it checks every 15 minutes.

If you start it after a reminder time has passed but before the paper opens, it sends the latest due reminder straight away. SWOT reports for a paper whose key opened in the last 3 days are also sent straight away.

## Good to know

- Students are picked up automatically from the Admin student list; their e-mail is the one you entered when adding them. Changing a student's course in Admin changes who gets the mails.
- A Google Workspace account can send 1,500 mails a day; a plain Gmail account only 100.
- To stop all mails: in the script, open **Triggers** (alarm-clock icon) and delete the `tick` trigger.
