# When Security Becomes the Bottleneck for Innovation

Designing security governance that protects the business without preventing it from moving forward.

Security governance

Imagine a product team that wants to experiment with a new technology.

The idea is relatively simple. A small group of employees will test a software application using synthetic data to determine whether it could improve an existing business process.

Before the experiment can begin, however, the team is asked to complete a security questionnaire, initiate a vendor assessment, obtain architectural approval, consult the privacy team and wait for several stakeholders to review the proposal.

Weeks pass. The experiment has not started. The business team begins exploring alternative ways to achieve the same objective.

From the security team's perspective, the established process is being followed. From the business team's perspective, the cost of exploring an idea has become greater than the perceived value of the experiment itself.

Neither team necessarily has unreasonable intentions.

The problem lies in how the organisation has designed the relationship between security and innovation.

> The problem is not security. It is disproportionate security.

Every organisation needs mechanisms to evaluate technology risk. Security assessments, architectural reviews, privacy evaluations and formal approvals serve legitimate purposes.

The difficulty arises when the intensity of these mechanisms is determined primarily by the existence of a process rather than the exposure created by the proposed activity.

Consider three hypothetical initiatives.

A marketing team wants to test a design application using publicly available information. A finance team wants to introduce an AI platform that processes confidential financial records. An engineering team wants to deploy a new application with privileged access to production infrastructure.

All three involve technology. All three may require some level of security consideration. But subjecting them to identical approval requirements would overlook substantial differences in their potential consequences.

The objective of risk-based governance is not to make every activity equally difficult to approve. It is to ensure that the level of scrutiny reflects the nature and significance of the exposure.

A security process that cannot distinguish between these situations may be consistent without being proportionate.

## The invisible cost of security friction

Security friction is not inherently undesirable.

Multi-factor authentication introduces friction. Restricting administrative access introduces friction. Requiring independent approval before a critical production change introduces friction.

These inconveniences are justified because they address identifiable risks.

Governance friction becomes problematic when additional effort produces little meaningful improvement in assurance.

A business owner completing multiple questionnaires containing substantially similar questions is experiencing friction. An assessor waiting for evidence that another department has already reviewed is experiencing friction. A product team discovering a fundamental security requirement shortly before deployment is experiencing friction.

The consequences are not limited to delayed projects.

Employees may become reluctant to involve security teams during the early stages of an initiative. Business owners may begin treating security approval as an administrative obstacle rather than a meaningful risk discussion. Some teams may adopt unofficial tools or workarounds to avoid lengthy processes.

This creates an uncomfortable possibility: a governance process designed to increase organisational visibility can, when poorly designed, provide incentives for activities to move outside that visibility.

The organisation may achieve greater control over the initiatives it knows about while losing visibility into the initiatives it does not.

## Security arrives too late

Consider a product team developing a customer-facing application over several months.

The architecture has been finalised. Commercial commitments have been made. Development resources have been allocated. A launch date has been communicated.

Only then is the application submitted for security review.

The assessment identifies weaknesses in authentication, data retention and access management. Addressing these concerns requires architectural changes, additional development effort and potentially a delayed launch.

The security team is now perceived as the reason the project cannot proceed.

But the underlying problem began much earlier.

Security requirements that could have influenced the original design were introduced when changing the design had become expensive.

This distinction matters because accelerating the final security assessment would not necessarily solve the problem. Even an immediate assessment could identify weaknesses that require substantial remediation.

The more useful intervention is to involve security when decisions are still relatively inexpensive to change.

Early security involvement should not mean assigning a security professional to every business meeting. It means making relevant security requirements, approved architectures and risk boundaries available when teams are deciding what to build.

## The Security Governance Friction Model

I would approach this problem by distinguishing between four sources of governance friction.

- Discovery friction occurs when business teams struggle to understand which security requirements apply to their proposed initiative.

- Evidence friction arises when teams must repeatedly collect, submit or validate information that already exists elsewhere in the organisation.

- Decision friction develops when approvals involve unclear ownership, unnecessary handovers or multiple stakeholders without clearly defined decision-making authority.

- Rework friction occurs when security requirements are introduced after significant design or implementation decisions have already been made.

These four categories form what I describe as the Security Governance Friction Model.

The purpose of the model is not to eliminate security reviews. It is to identify where the governance process consumes time and resources without producing a corresponding improvement in risk understanding or control effectiveness.

For example, an independent assessment of a new payment platform may require considerable time and effort. That friction could be entirely justified.

Conversely, requiring a team to obtain three separate approvals for an isolated experiment using synthetic data may provide limited additional assurance if those approvals examine substantially the same information.

> The distinction is not between fast and slow governance. It is between necessary and avoidable friction.

## Create room for responsible experimentation

An organisation does not need to approve every aspect of a technology before allowing a carefully bounded experiment.

A proof of concept can sometimes operate within conditions that substantially limit its exposure.

These might include an isolated environment, synthetic data, restricted user access, no production integrations, limited operational permissions and a defined expiry date.

Within such boundaries, the business can evaluate whether the technology is worth pursuing before investing in a more comprehensive assessment.

This does not mean that experiments should be exempt from security requirements. An experimental system can still introduce malware, disclose confidential information, create unauthorised network connections or violate contractual obligations.

The important distinction is that a limited experiment and a production deployment represent different decisions.

Permission to explore a technology should not automatically become permission to operationalise it.

A successful proof of concept may establish business value. It does not establish production readiness.

When the experiment moves towards real customer information, enterprise integrations or operational decision-making, the original boundaries should be reconsidered and the appropriate assurance activities performed.

## Not every initiative needs the same approval pathway

A more proportionate governance approach could provide several routes through the security approval process.

- Low-exposure activities operating within established security boundaries could follow a streamlined pathway based on predefined requirements.

- Initiatives introducing new suppliers, confidential information or unfamiliar integrations could receive targeted assessments focused on the risks that distinguish them from previously approved activities.

- Systems supporting critical operations, processing highly sensitive information or introducing significant regulatory exposure could undergo comprehensive multidisciplinary assessment.

The classification should depend on the actual exposure rather than the name of the initiative.

A small proof of concept connected to a production identity platform may deserve greater scrutiny than a large internal demonstration operating in an isolated environment.

Similarly, an existing approved supplier introducing a new AI feature may require reassessment even though no new procurement activity has occurred.

Proportionate governance requires the ability to recognise these differences.

## Measure the quality of the decision, not just the speed

There is a danger in responding to excessive governance friction by making assessment turnaround time the primary measure of success.

A security team can improve its completion statistics by reducing assessment depth, overlooking uncertainty or accepting inadequate evidence.

That is not effective governance.

A better approach would examine both efficiency and assurance quality.

How much time is spent waiting for decisions rather than actively assessing risk? How often are business teams asked to provide duplicate evidence? How many significant security requirements are identified after development has begun? How frequently do approved initiatives subsequently operate outside their agreed boundaries?

These questions help distinguish a genuinely efficient security programme from one that merely processes approvals quickly.

Security teams should be able to demonstrate that reducing unnecessary friction has not weakened the quality of their decisions.

## The responsibility goes both ways

Business stakeholders also have obligations.

Early security involvement is ineffective if teams withhold important information, underestimate the sensitivity of their data or present a production-ready implementation as a limited experiment.

Commercial urgency does not automatically justify accepting cybersecurity exposure. Nor should a business owner be permitted to bypass legal requirements or mandatory controls simply because compliance is inconvenient.

There will always be initiatives that require substantial changes, additional investment or rejection.

An effective governance programme must retain the authority to make those decisions.

The difference is that its decisions should be understandable, evidence-based and proportionate to the risks involved.

## Protecting the ability to innovate

The relationship between cybersecurity and innovation is often presented as a trade-off between protection and progress.

I think that framing overlooks something important.

A business that can experiment safely, identify unacceptable risks early and make informed technology decisions is better positioned to innovate responsibly.

Security governance should provide the conditions under which that becomes possible.

Sometimes this requires introducing additional controls. Sometimes it requires challenging an architectural decision. Sometimes it requires removing an unnecessary approval step.

The maturity of a security programme should not be judged by how difficult it is to obtain permission.

It should be judged by how effectively it helps the organisation distinguish between the risks worth taking, the risks that need managing and the risks it cannot afford to accept.

> Security should make the consequences of innovation more predictable, not make innovation itself unpredictable.

! The scenarios in this article are hypothetical. The Security Governance Friction Model is a proposed analytical framework, not an established industry standard.
