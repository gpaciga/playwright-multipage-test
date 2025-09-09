# Multiple page screenshot demo

When a test uses multiple pages, it is difficult to be able to see which screenshot belongs to which object.

Run tests with `npm run test`.

The example test uses three separate sessions.
The use case for this is something like wanting to confirm what three separate
users see given some system state.

When the test fails, three screenshots are taken on failure automatically.
However, there's no easy way to tell which screenshot belongs to which session.
The same is true in the trace viewer.

We should be able to label sessions in some way that persists into the HTML report and trace,
so that I can see at a glance which screenshot corresponds to the user that had the failed expectation. 

