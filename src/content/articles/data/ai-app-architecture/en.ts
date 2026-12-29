import type { ArticleTranslation } from "../../types";
import { CHECKS, SERVER } from "./code";

export const en: ArticleTranslation = {
  slug: "ai-app-architecture",
  title: "AI app architecture: a simple and secure plan",
  subtitle: "The parts of an app that uses an AI model, with tested code",
  seoTitle: "AI App Architecture: A Simple and Secure Plan",
  metaDescription:
    "The five parts of an AI app, where your API key must stay, and the checks that limit cost and attacks. With a small Node.js server you can run and test.",
  imageAlt: "Share card of Wassim Gatri's guides",
  keywords: ["AI app architecture", "how to build an AI app", "protect AI API key", "LLM app security", "AI app Node.js example"],
  summary:
    "A safe AI app has five parts: the page, your server, the checks, the database and the AI model. The page never talks to the model directly, because the API key, the limits and the control of the answer must all live on your server.",
  body: [
    {
      type: "callout",
      tone: "warning",
      title: "Before you start",
      text: "This is a starting plan, not a full security review. The code was run on 28 December 2026 with Node.js 24.22 and a fake model. Before you handle personal data, health data or payments, ask someone experienced to review your app.",
    },
    { type: "p", text: "**I can build an app with an AI tool in one evening. What has to be in place before real people use it?**" },
    {
      type: "p",
      text: "AI coding tools are good at making something that works on your screen. They are weaker at the parts you do not see: who can call your server, how much it can cost you, and what happens when the model gives a bad answer.",
    },
    { type: "p", text: "This guide gives you the plan I would use for a small app that sends text to an AI model. It works with any provider." },

    { type: "h2", id: "five-parts", text: "1. What are the parts of an AI app?" },
    { type: "p", text: "Keep five parts in mind. Each has one job, and one thing it must never do." },
    {
      type: "table",
      caption: "The five parts of a small AI app",
      head: ["Part", "Its job", "What it must never do"],
      rows: [
        ["The page (front end)", "Collects the text and shows the answer", "Hold the API key or decide who is allowed"],
        ["Your server (back end)", "Receives each request and calls the model", "Trust what the page sends"],
        ["The checks", "Sign-in, size, number of requests, shape of the answer", "Depend on a sentence in the prompt"],
        ["The database", "Keeps users, usage and saved results", "Give one user the data of another"],
        ["The AI model", "Writes the answer", "Act on your data without a check"],
      ],
    },
    { type: "p", text: "A request always follows the same path: page, server, checks, model, checks again, page. The second round of checks is the one most people forget." },

    { type: "h2", id: "api-key", text: "2. Where should the API key live?" },
    {
      type: "p",
      text: "Only on your server, in an environment variable. Everything you send to a browser or a phone can be read by its user, even when the code looks unreadable. [Google says the same for the Gemini API](https://ai.google.dev/gemini-api/docs/api-key): never expose keys on the client side in production, and put a backend in front.",
    },
    {
      type: "ul",
      items: [
        "Do not write the key in the code, and do not commit it to Git.",
        "Use a different key for tests and for the live app.",
        "Set a spending limit with your provider if it offers one.",
        "If a key leaks, revoke it first. Deleting the file is not enough, because Git keeps the history.",
      ],
    },
    { type: "p", text: "In some frameworks, a variable with a public prefix goes to the browser. In Next.js that prefix is `NEXT_PUBLIC_`, so never use it for a secret key." },

    { type: "h2", id: "checks", text: "3. Which checks does every request need?" },
    {
      type: "p",
      text: "Each call to a model costs money, so an open server is an open wallet. OWASP, the reference for web security, calls this risk [unbounded consumption](https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/). It recommends limits on size, limits per user and timeouts.",
    },
    { type: "p", text: "The first half of the server holds these checks:" },
    { type: "code", caption: "app.mjs, first part: size limit, requests per user and control of the answer", code: CHECKS },
    { type: "p", text: "Look at `parseSummary`. It accepts one exact shape: a short title and up to five short points. Anything else is refused." },

    { type: "h2", id: "server", text: "4. What does the server look like?" },
    { type: "p", text: "The second half puts the checks in order. The cheap ones run first, so a bad request never reaches the model and never costs you anything." },
    { type: "code", caption: "app.mjs, second part: the server", code: SERVER },
    {
      type: "p",
      text: "You give it two functions. `getUser` reads the session with your sign-in system. `callModel` sends the text to your provider and returns its answer as text. Because they come from outside, you can test the server without a real key.",
    },
    {
      type: "p",
      text: "Sign-in must be checked on the server for every request. Hiding a button is not protection. OWASP is clear that [access control only works in trusted server-side code](https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/).",
    },

    { type: "h2", id: "tests", text: "5. How do you know the checks work?" },
    { type: "p", text: "Replace the model with a function that returns whatever you want, then try to break your own server. These are the seven cases I ran on the code above, with the test tool built into Node.js (`node --test`):" },
    {
      type: "ul",
      items: [
        "A signed-in user gets a clean answer.",
        "No session, empty text or text that is too long: refused, and the model is not called.",
        "An answer with the wrong shape is refused.",
        "The model fails: the user sees a clear error and the server keeps running.",
        "Request number 21 in the same hour is refused.",
        "A body of 300,000 characters gets a clean error.",
        "The sign-in system fails: the user gets an error and the server keeps running.",
      ],
    },
    { type: "p", text: "My first version failed the last one: the whole server stopped. The code looked right, and only the test showed the problem." },

    { type: "h2", id: "prompt-injection", text: "6. What if someone tricks the model?" },
    {
      type: "p",
      text: "It will happen. A user, a web page or a file can contain text such as “ignore your instructions”. This is [prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), first on the OWASP list for AI apps. OWASP says it is unclear whether any method prevents it completely.",
    },
    { type: "p", text: "So do not ask “how do I stop it?”. Ask “what can it do if it works?”, and make that answer small:" },
    {
      type: "ul",
      items: [
        "**Show answers as text.** Use `textContent`, not `innerHTML`, so that code written by the model does not run in the page.",
        "**Give the model few powers.** If it only needs to read, do not let it write or delete. OWASP calls the opposite [excessive agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/).",
        "**Ask a person before anything serious.** Sending an email, paying or deleting needs a click from the user.",
        "**Never run its answer as a command.** The same goes for database queries. See [improper output handling](https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/).",
        "**Keep secrets out of the prompt.** Assume that a user can make the model repeat it.",
      ],
    },

    { type: "h2", id: "ai-tool-mistakes", text: "7. What do AI coding tools get wrong, and how do you check?" },
    {
      type: "steps",
      items: [
        { title: "The key ends up in the page", text: "Open your live app, then the browser's developer tools. Search all the loaded files for the first characters of your key. You must find nothing." },
        { title: "The check exists only in the page", text: "Sign out, then send the same request straight to your server. It must answer 401." },
        { title: "There is no limit", text: "Send 25 requests in a row with a test account. The last ones must be refused." },
        { title: "One user can read another's data", text: "Create two test accounts and try to open a result of the first with the second. It must be refused." },
        { title: "The errors say too much", text: "Break something on purpose. The user must see a simple sentence, not a file path or a piece of your code." },
      ],
    },
    { type: "p", text: "You can ask the AI tool to write these tests. Read them before you trust them, because a test that checks nothing also passes." },

    {
      type: "faq",
      id: "faq",
      title: "Frequently asked questions",
      items: [
        { q: "Do I need a server for an AI app?", a: "Yes, as soon as other people use it with your API key. It can be small, for example one serverless function, but the key and the checks must be there and not in the page." },
        { q: "Can I keep the request count in memory, as in the example?", a: "Only for one server. The count is lost at each restart, and two servers do not share it. Move it to your database before you grow." },
        { q: "Is a good system prompt enough to protect my app?", a: "No. A prompt guides the model, but it is not a security control. The limits, the sign-in and the control of the answer must be in your code." },
        { q: "Which AI provider should I choose?", a: "The plan is the same for all of them. Compare the price, the quality on your own examples and what each one does with the data you send." },
        { q: "Can I send my users' personal data to a model?", a: "Send as little as possible, read your provider's data terms and tell your users. In the EU, the GDPR applies, so ask a specialist when the data is sensitive." },
      ],
    },
    {
      type: "sources",
      id: "official-sources",
      title: "Official sources",
      items: [
        { label: "Top 10 risks for LLM apps, 2025 (OWASP)", url: "https://genai.owasp.org/llm-top-10/" },
        { label: "LLM01: prompt injection (OWASP)", url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/" },
        { label: "LLM05: improper output handling (OWASP)", url: "https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/" },
        { label: "LLM06: excessive agency (OWASP)", url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/" },
        { label: "LLM10: unbounded consumption (OWASP)", url: "https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/" },
        { label: "A01: broken access control, 2025 (OWASP)", url: "https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/" },
        { label: "Cross-site scripting prevention (OWASP)", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html" },
        { label: "Using Gemini API keys (Google)", url: "https://ai.google.dev/gemini-api/docs/api-key" },
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Update note",
      text: "Sources read and code run on 28 December 2026 with Node.js 24.22. Tools and providers change fast, so check their current documentation.",
    },
  ],
  guide: [
    {
      type: "keyFacts",
      items: [
        { label: "Parts", value: "Page, server, checks, database, model" },
        { label: "API key", value: "On the server only" },
        { label: "Limits in the example", value: "4,000 characters, 20 requests per hour" },
        { label: "Tested with", value: "Node.js 24.22, no extra package" },
      ],
    },
    { type: "h2", id: "path-in-brief", text: "The full path in brief" },
    {
      type: "ol",
      items: [
        "Draw the five parts of your app.",
        "Put the API key on the server.",
        "Check sign-in, size and number of requests before the model.",
        "Check the shape of the answer after the model.",
        "Test the bad cases with a fake model.",
        "Try the five checks on the live app.",
      ],
    },
  ],
};
