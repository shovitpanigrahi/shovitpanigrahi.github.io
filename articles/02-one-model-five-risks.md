# The Same AI Model, Five Use Cases, Five Different Risks

Why AI governance must look beyond the model and examine the decisions it influences.

AI governance | Governing Intelligence

Imagine five departments within an organisation submitting requests to use the same generative AI model.

Marketing wants to draft emails. Human Resources wants to screen job applicants. Finance wants to support lending decisions. Customer Service wants to automate responses to complaints. Information Security wants to analyse security alerts and initiate containment actions.

The technology is identical. The model provider is identical. Even the underlying contractual security commitments might be identical.

Should all five departments receive the same security approval?

It seems like a straightforward question, yet it exposes an important challenge in enterprise AI governance. An organisation can understand the technology reasonably well without fully understanding the risks created by its application.

> A model's capabilities tell us what it can do. Its business context tells us what could happen when it does it.

## Five departments, five different problems

Consider the following hypothetical implementations of a single large language model.

### 1. Marketing: Drafting internal communications

An employee uses AI to improve the wording of an internal announcement. The generated text is reviewed, edited and distributed by the employee.

An inaccurate response might create confusion or require additional editing. The consequences are generally manageable, assuming sensitive information is not entered into an unauthorised environment.

The governance priorities are confidentiality, acceptable use, accuracy and intellectual property.

### 2. Human Resources: Screening job applicants

The same model is now connected to a recruitment platform. It analyses CVs, evaluates candidates against job requirements and recommends a shortlist.

An inaccurate response is no longer simply an inconvenience. It could influence someone's access to employment.

Historical biases, inconsistent evaluation criteria and inappropriate inferences about candidates introduce concerns that conventional information security controls cannot resolve on their own.

Encryption might protect a candidate's CV. It does nothing to establish whether the candidate was evaluated fairly.

### 3. Finance: Supporting lending decisions

The model is introduced into a financial services workflow to summarise applicants' financial circumstances and recommend whether they qualify for credit.

An incorrect interpretation of financial information could influence lending decisions, expose the organisation to losses or unfairly disadvantage an applicant.

The organisation now needs stronger evidence of reliability, explainability, data quality, accountability and regulatory compliance.

The consequences of an incorrect output extend considerably beyond the technology department.

### 4. Customer Service: Resolving customer complaints

The model interacts directly with customers, interprets complaints and provides responses without prior human review.

An incorrect statement about refund eligibility, contractual obligations or product safety could have financial, legal or reputational consequences.

The risk increases further if the system can issue refunds, modify accounts or make commitments on behalf of the organisation.

What began as a conversational interface has acquired operational authority.

### 5. Information Security: Responding to security incidents

Finally, the model analyses security alerts and recommends containment measures. It is subsequently given permission to disable accounts or isolate affected devices.

An incorrect recommendation could disrupt legitimate business operations. A missed threat could allow an incident to escalate.

The system also has access to sensitive operational information and may become a target for adversarial inputs.

Its ability to act within the environment introduces a different category of exposure from its ability to generate text.

In all five scenarios, the underlying model is unchanged. What differs is the information it receives, the authority it possesses and the consequences of its mistakes.

## When an AI capability becomes a business risk

There is a useful distinction between a model's technical characteristics and the risks of the system built around it.

Hallucination, for example, is a recognised concern associated with generative AI. But its business significance depends heavily on where the generated information goes.

An invented sentence in an internal email might be corrected within seconds. An invented justification in a lending recommendation could influence a decision that affects an individual's financial circumstances.

Similarly, prompt injection becomes a more consequential concern when an AI system has access to confidential information or permission to execute actions.

The underlying weakness may be similar. The resulting exposure is not.

This is why assessing a model in isolation cannot establish whether every application built upon it is acceptable.

NIST's AI Risk Management Framework recognises this distinction through its MAP function, which considers the intended purpose, deployment environment, affected stakeholders and potential consequences of an AI system.[1]

The EU AI Act also incorporates intended purpose into its approach to classifying AI systems, including specified applications in employment and creditworthiness assessment.[2]

The principle is already established. The challenge is making it practical within enterprise approval processes.

## Four questions that change the assessment

I would approach AI use-case classification through four dimensions: purpose, data, authority and consequences.

- Purpose: What business activity is the AI system supporting? Drafting content is fundamentally different from influencing employment, financial or operational decisions.

- Data: What information can the system access, process, retain or disclose? Public information, employee records, financial data and privileged security telemetry create different exposures.

- Authority: What can the system actually do? There is a considerable difference between generating a recommendation and executing an action without human approval.

- Consequences: Who could be affected if the system produces an incorrect, biased, manipulated or otherwise inappropriate output? How serious would the harm be, and how easily could it be reversed?

These four dimensions provide a starting point for understanding the business exposure created by an AI implementation.

They also help reveal situations where apparently simple applications deserve closer scrutiny. An email assistant processing confidential acquisition documents may require stronger confidentiality controls than a public-facing chatbot answering basic product questions.

Risk cannot always be inferred from the name of the use case.

## The gradual expansion of AI authority

An additional governance challenge emerges after deployment.

Consider a customer service assistant that initially drafts responses for employees to review. Once the organisation becomes comfortable with its performance, it allows the assistant to respond directly to customers. Later, it integrates the system with account management and payment platforms.

The model may remain unchanged throughout this progression.

> Its authority, however, has expanded considerably.

This is what I would describe as AI authority drift: the gradual expansion of an AI system's influence or operational permissions beyond the conditions under which it was originally approved.

A model inventory might record the same technology throughout this process. A use-case inventory should recognise that the risk relationship has changed.

New integrations, increased autonomy, expanded data access and changes to affected stakeholders should therefore be considered potential reassessment triggers.

## A two-layer approach to AI approval

Organisations need not repeat an entire technical assessment whenever another department wants to use an approved model.

A more proportionate approach would separate AI assurance into two layers.

The first evaluates the shared model and platform. This includes supplier assurance, hosting arrangements, data retention, access management, model limitations and relevant technical security testing.

The second evaluates the specific business application. This includes its intended purpose, information flows, operational permissions, human oversight, affected individuals and potential consequences.

The first layer establishes which common controls and assurances can reasonably be inherited.

The second determines whether those assurances are sufficient for the proposed use.

A recruitment application and an internal writing assistant may inherit the same platform security assessment. They should not automatically inherit the same risk acceptance decision.

## Approve the boundaries, not just the technology

A useful AI approval should describe the conditions under which the system may operate.

Which information may it process? Which decisions may it influence? What actions may it perform? Where is human intervention required? What changes would invalidate the original approval?

These boundaries give business owners a clearer understanding of what has actually been authorised. They also provide security and governance teams with a practical basis for identifying changes that warrant reassessment.

The objective is not to make every AI implementation difficult to approve. It is to ensure that the effort invested in governance reflects the potential consequences of the implementation.

An organisation might have one approved AI model and fifty distinct reasons to reconsider how it is being used.

The model is only the beginning of the risk conversation.

## References

National Institute of Standards and Technology. Artificial Intelligence Risk Management Framework (AI RMF 1.0). 2023. Section 5.2, MAP function, particularly MAP 1.1, MAP 1.4, MAP 2.1 and MAP 2.2. https://doi.org/10.6028/NIST.AI.100-1

European Union. Regulation (EU) 2024/1689 — Artificial Intelligence Act. Article 6 and Annex III. https://eur-lex.europa.eu/eli/reg/2024/1689/oj

! The scenarios are hypothetical. The four-dimensional classification approach, two-layer approval model and authority drift terminology are illustrative editorial interpretations, not official standards or validated risk measurement methodologies. The views expressed are personal and do not represent any current or former employer.
