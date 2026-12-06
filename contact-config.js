/* =========================================================================
   CONTACT PAGE — AVAILABILITY SETTINGS
   =========================================================================
   To show that the artist is NOT taking new projects, change
   acceptingProjects to false. Save, then refresh the Contact page.
   Change it back to true to return to normal.

   hideForm   when not accepting projects, true hides the message form
              (the email address and LinkedIn stay visible). Use false to
              keep the form showing.

   The headings and messages can be reworded freely. Keep the straight
   double quotes around the text, and put a backslash before any double
   quote inside it.
   ========================================================================= */

window.CONTACT_SETTINGS = {
  acceptingProjects: true,
  hideForm: true,

  availableHeading: "Currently booking new projects",
  availableMessage: "Get in touch about print, identity, or photography work.",

  unavailableHeading: "Not currently taking new projects",
  unavailableMessage: "Thank you for your interest. Her schedule is full right now, but you're welcome to send an email and she'll reply when she can."
};
