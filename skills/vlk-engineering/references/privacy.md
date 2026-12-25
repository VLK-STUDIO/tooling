# Build privacy in

Use this whenever a change collects, stores, shares, logs or deletes information about people. Laws differ by where those people are. These questions follow the [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj), a demanding starting point. Name the laws that apply to the project. They need a qualified person's judgment, so report open legal questions instead of settling them.

In a plan, state for each new kind of data: its purpose, who sees it, how long it is kept, and what happens to it when someone exports or deletes their account. Cover everyone the data describes, not only the person using the feature.

## Before collecting

- What is each field for? If this release does not use it, do not collect it.
- What allows this use: consent, a contract, a legal duty or another lawful basis? Record it. Withdrawing consent must be as easy as giving it.
- Is any of it sensitive, such as health, biometrics, beliefs, sexual orientation or data about children? Stop and raise it before building.
- Could the feature put people at high risk, for example by profiling them, monitoring them or using sensitive data at scale? Raise the need for an impact assessment.
- Is the most private option the default?

## While storing and using

- Set how long each kind of data is kept and what deletes it. Include backups, caches, search indexes, exports and files.
- Limit who can read it, including staff and agents. Encrypt it in transit and at rest. Record access to sensitive records.
- Keep personal data and secrets out of logs, error reports, analytics, URLs, test fixtures and prompts. Use invented people in tests and demos.
- List every outside service that receives it, including AI providers: what it gets, where it is processed, under which contract, and whether it trains on it. Ask before adding one.

## What people can do

- See, correct, export and delete their data, and object to uses they did not ask for. Check that deletion reaches every copy and outside service, and state what must be kept and why.
- Learn in plain words what is collected and why, at the moment it is asked for.

## Show that it works

Create an invented person, use the feature, then export and delete them. Search the database, files, logs and outside services for what remains. Check that another person cannot read the data.

Keep a short record in the project of the data held, its purpose, retention, recipients and owner. Know who responds to a leak: the GDPR can require notifying the authority within 72 hours. The EDPB's [guidelines on privacy by design](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-42019-article-25-data-protection-design-and_en) give worked examples.
