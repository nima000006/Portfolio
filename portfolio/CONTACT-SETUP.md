# Enable the portfolio contact form

The website sends requests to its own Vercel function at `POST /api/contact`.
The function forwards only the sender's name, email, and message to Formspree.
Formspree stores submissions in its dashboard and can notify the verified
recipient by email. The website does not store a separate copy or log fields.

1. In [Formspree](https://formspree.io/), create a fresh contact form. Set and
   verify the portfolio owner's email as the notification recipient. Check that
   email notifications and spam protection are enabled. Formspree does not
   require a custom sender domain for this setup.
2. Copy the form ID only, the part after `https://formspree.io/f/`. On the
   Vercel portfolio project, add `CONTACT_FORM_ID` as a server environment
   variable for the intended environment. Do not prefix it with `VITE_` or
   place it in the repository. Changes to Vercel environment variables apply
   to new deployments. Keep the SPA fallback from rewriting API routes.
3. Only after the owner approves a test and the intended deployment, submit
   a distinctive dummy message in the public contact page. Verify the
   submission in Formspree and that the notification reached the intended
   inbox (including the spam folder if needed). A form confirmation only
   means the provider accepted the submission; it does not prove email
   delivery. Verify separately before telling the owner that delivery works.

Without configuration, the function returns HTTP 503; visitors can use the
direct email or LinkedIn links. The handler also returns the provider's 429
rate-limit status as an instruction to wait. Vite's normal local preview does
not run Vercel functions. Run the server checks without an account or credentials:

```sh
node --test tests/contact.test.mjs
```

[Formspree setup and submissions](https://help.formspree.io/articles/building-your-form/create-a-form/)
 · [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite)
