# The Four Minds of Cybersecurity: How an Auditor, Risk Manager, CISO and Business Owner See the Same Problem

Why the best cybersecurity decisions emerge from understanding different perspectives, rather than defending just one.

Security governance | Field Notes

Imagine a financial services organisation that relies on a legacy application for its daily transaction processing.

The application has been around for years. Employees know how to use it, several business processes depend on it, and despite its age, it continues to serve an important purpose.

During a security review, however, the assessment team discovers that the application does not support multi-factor authentication (MFA) for privileged users. The underlying technology is also approaching the end of its supported lifecycle.

Replacing it would require considerable investment, months of development and a carefully managed transition.

A meeting is scheduled.

The auditor begins the discussion.

"We have a critical application that does not meet our privileged access requirements. This needs to be reported."

The risk manager responds.

"Agreed. But before deciding how urgently we need to act, we should understand the actual exposure."

The CISO suggests exploring alternative security controls until the application can be replaced.

The business owner, meanwhile, has a different concern.

"If we take this application offline tomorrow, we may not be able to complete our daily transactions."

Four professionals are sitting in the same room, discussing the same application and examining the same security weakness.

Yet each sees a different problem.

Their disagreement is not necessarily a failure of communication. It reflects the different responsibilities they carry.

And understanding those responsibilities is often the first step towards finding a solution.

## 1. The auditor sees a control deficiency

For the auditor, the starting point is relatively straightforward.

The organisation's information security policy requires MFA for privileged access to critical information systems. The application does not support it, and there is no formally authorised exception.

There is a difference between what the organisation requires and what is happening in practice.

However, a good auditor would want to understand more than the missing control.

Are privileged accounts regularly reviewed? Is administrative activity monitored? Are there alternative safeguards? Has management previously identified this weakness?

The answers help establish the significance of the finding.

During the meeting, the business owner explains that replacing the application is likely to be expensive. The technology team confirms that introducing native MFA is not technically feasible.

The auditor understands both concerns.

But implementation difficulties do not, by themselves, change the applicable control requirement.

A finding can remain valid even when immediate remediation is neither commercially nor technically practical.

The auditor's responsibility is to establish the facts, evaluate the evidence and communicate the deficiency objectively. Management is responsible for deciding how to address it.

Maintaining that distinction protects the independence of the assurance process.

## 2. The risk manager sees an exposure

The risk manager approaches the problem differently.

Knowing that MFA is absent tells us something important about the application. It does not, on its own, tell us the full extent of the risk.

Consider two applications with the same authentication weakness.

The first operates within a restricted internal network. Only a handful of authorised employees can access it, and administrative activities are monitored.

The second is remotely accessible, processes sensitive customer information and has numerous privileged accounts with limited monitoring.

Both applications lack MFA, but their potential exposure could be considerably different.

The risk manager wants to understand how the weakness could lead to an incident and what the consequences might be.

This requires considering the application's accessibility, the information it processes, the privileges available to users, relevant threats and the effectiveness of existing safeguards.

There is also the question of uncertainty.

Suppose the technology team claims that privileged activities are regularly monitored but cannot produce sufficient evidence of that monitoring.

The risk manager cannot confidently rely on that safeguard when evaluating residual risk.

This is an important distinction between knowing that a weakness exists and understanding the exposure it creates.

A risk assessment should help management decide which treatment options are appropriate, how urgently action is required and whether the remaining uncertainty is acceptable.

Assigning a risk rating is part of that process. It is not the end of it.

## 3. The CISO sees a problem that needs managing today

While the assessment and audit discussions are important, the CISO has an immediate operational concern.

The application is already in use. Its authentication weakness exists today, and replacing it could take six months.

What happens during those six months?

One possibility would be to introduce an MFA-protected administrative gateway, requiring privileged users to authenticate through a controlled access point before reaching the application.

Direct access could be restricted, unnecessary privileged accounts removed and administrative activities more closely monitored.

These measures would not necessarily resolve every underlying weakness, but they could reduce immediate exposure.

Their effectiveness would also need to be demonstrated.

An MFA-protected gateway offers little protection if administrators can bypass it. Enhanced monitoring is of limited value if suspicious activity is never investigated.

The CISO must therefore evaluate whether the proposed safeguards provide meaningful protection, rather than simply introducing another security tool.

There is also a wider consideration.

If several applications across the organisation suffer from similar limitations, perhaps the real problem is not a single missing authentication control. It may be the absence of a sustainable strategy for managing legacy technology.

Addressing one application could provide temporary relief. Developing a broader modernisation strategy could prevent the same problem from recurring elsewhere.

This is where the CISO's responsibilities extend beyond technical controls and into security strategy, investment and programme management.

## 4. The business owner sees tomorrow's operations

While the discussion revolves around authentication, threats and security controls, the business owner is thinking about what happens when employees arrive at work tomorrow.

The application supports transaction processing. Replacing it involves migrating information, rebuilding integrations, training employees and testing existing business processes.

Taking it offline without a suitable alternative could create transaction backlogs, customer delays and financial reconciliation problems.

From the business owner's perspective, the proposed security response could introduce a new operational risk.

That concern deserves attention.

However, the importance of an application does not automatically justify its security weaknesses. If anything, its criticality makes the consequences of compromise more significant.

The business owner brings information that the other professionals may not have: how the application supports business activities, what disruption would mean for customers and which operational alternatives are available.

That context can help the organisation develop a treatment strategy that would otherwise be difficult to implement.

## 5. When everyone does their job, but nothing happens

The meeting concludes.

The auditor records a finding. The risk manager completes an assessment. The CISO recommends interim safeguards and eventual replacement. The business owner acknowledges the concern.

Management subsequently reviews the proposed replacement programme.

Unfortunately, the funding request is rejected. Other technology projects have already consumed most of the available budget.

The business owner suggests keeping the application operational until the next financial year.

The CISO is uncomfortable with the delay. The risk manager questions whether the organisation can tolerate the exposure for another year. The auditor maintains that the control deficiency remains unresolved.

Three months later, the application continues operating under substantially the same conditions.

Everyone has performed their individual responsibilities, yet the organisation has made little progress.

This is where the problem becomes particularly interesting.

An audit finding does not allocate a budget. A risk assessment does not implement a control. A technical recommendation does not automatically authorise operational changes. A business owner's acknowledgement does not constitute formal risk acceptance.

The organisation has produced several useful outputs without connecting them to an accountable decision.

What began as an authentication weakness has exposed a weakness in governance.

The four professionals understand different aspects of the problem:

| Professional | What they need to establish |
|---|---|
| Auditor | Whether established requirements are being fulfilled and supported by evidence. |
| Risk Manager | What could happen and how significant the exposure is. |
| CISO | Which safeguards can provide effective and sustainable protection. |
| Business Owner | How the proposed response affects operations and business objectives. |

The challenge is bringing these perspectives together without compromising their individual responsibilities.

## 6. The Four-Perspective Security Decision Framework

One way to approach this challenge is through what I call the Four-Perspective Security Decision Framework.

Before making a significant cybersecurity decision, the organisation should consider four dimensions.

**Assurance:** What can we demonstrate? Which requirements apply, what evidence is available and where are the deficiencies?

**Exposure:** What could happen? What are the relevant threats, potential consequences, existing safeguards and remaining uncertainties?

**Protection:** What can we realistically do about it? Which technical or organisational measures could reduce the exposure, and what would their implementation require?

**Business impact:** What would the decision mean for the organisation? How would it affect operations, customers, resources and business continuity?

These questions help establish a more complete understanding of the problem before selecting a treatment strategy.

The framework does not require four separate professionals to attend every security meeting. Organisational structures differ, and certain decisions may require additional input from legal, privacy, compliance or finance teams.

Its purpose is to ensure that relevant perspectives are not overlooked.

NIST's Cybersecurity Framework 2.0 recognises the importance of connecting cybersecurity risk management with organisational objectives, responsibilities and oversight.[1] ISO 31000 similarly emphasises integrating risk management into organisational activities and decision-making.[2]

The challenge is translating these principles into decisions when security requirements, operational priorities and available resources do not neatly align.

## 7. Finding a way forward when the budget is not available

The four professionals return to the discussion.

The CISO explains that replacing the entire application is not the only available option.

"What if we restrict all privileged access through a secured gateway while preparing a permanent replacement?"

The business owner considers the proposal.

"If that allows transaction processing to continue, we could support the necessary operational changes."

The risk manager adds an important condition.

"We need to validate those safeguards before deciding whether the remaining exposure is acceptable."

The auditor raises a final consideration.

"And we still need to establish whether the alternative satisfies our requirements or whether a formal exception is necessary."

The conversation has changed.

Instead of debating whether the application should remain operational, the organisation is now examining the conditions under which continued operation might be permissible.

Assuming the proposed controls are technically feasible, the organisation could develop a phased response.

| Stage | Proposed action |
|---|---|
| Immediate protection | Introduce an MFA-protected gateway, restrict direct access and strengthen monitoring. |
| Control validation | Test whether the safeguards work and reassess the residual risk. |
| Controlled operation | Obtain any necessary and permissible time-bound exception from the authorised decision-maker. |
| Permanent remediation | Escalate the funding requirement and establish a funded replacement plan with accountable milestones. |
| Independent validation | Verify that the eventual corrective action addresses the original deficiency. |

The rejected budget request cannot simply be treated as a decision to accept the risk. If the remaining exposure exceeds the organisation's risk appetite or delegated authority, it must be escalated.

Equally, if applicable regulatory requirements do not permit an alternative safeguard or exception, continued operation may not be an available option.

The organisation may need to reconsider its investment priorities, restrict the application or develop an alternative way of delivering the affected business service.

A practical solution does not always mean finding a comfortable compromise. Sometimes it means making a difficult decision with a much clearer understanding of its consequences.

## 8. From four opinions to one accountable decision

There is still a practical challenge.

The auditor maintains an audit finding. The risk manager maintains a risk register. The CISO tracks security improvements, while the business owner manages operational activities.

How can the organisation ensure that these separate records contribute to the same outcome?

I would introduce a shared **Security Decision Record**.

Rather than replacing existing governance records, it would connect them by documenting the decision, its supporting reasoning and the conditions under which it remains valid.

For the legacy application, an illustrative record might look like this:

| Decision element | Illustrative record |
|---|---|
| Identified problem | Critical legacy application lacks MFA for privileged users. |
| Business dependency | Daily transaction processing and reconciliation. |
| Treatment decision | Interim safeguards followed by permanent replacement. |
| Interim safeguards | MFA-protected gateway, restricted direct access and enhanced monitoring. |
| Accountable owner | Application business owner. |
| Implementation responsibility | Security and technology teams. |
| Target milestones | Interim safeguards within 30 days; replacement within 180 days, subject to approved funding and feasibility. |
| Residual risk | Reassess after validating interim controls. |
| Decision authority | Designated management or risk acceptance authority. |
| Unresolved concerns | Replacement funding and effectiveness of alternative safeguards. |
| Reassessment triggers | Control failure, security incident, increased exposure or missed milestones. |
| Closure criteria | Permanent remediation and appropriate independent validation. |

The dates are illustrative. Actual deadlines should reflect the seriousness of the exposure, applicable requirements and implementation feasibility.

The record also creates a place for professional disagreement.

If the CISO considers the proposed safeguards inadequate, or the risk manager believes the remaining exposure is unacceptable, those concerns should remain visible to the authorised decision-maker.

They should not disappear simply because a meeting has concluded.

There is also an important distinction between accepting residual risk and resolving an audit finding.

A formally authorised exception may allow an organisation to tolerate certain exposure for a defined period, where permitted. It does not necessarily establish that the original control deficiency has been corrected.

The auditor should retain the independence to evaluate management's response against the applicable criteria.

This distinction reflects the separation between independent assurance and management responsibilities recognised in the IIA's Global Internal Audit Standards.[3]

The value of a Security Decision Record is not that it forces everyone to agree. It makes the organisation's decisions, disagreements, responsibilities and commitments visible.

## Closing thoughts

Imagine returning to the organisation six months later.

Management has reconsidered its investment priorities and funded the replacement. The legacy application has been retired, privileged access is appropriately secured, and business operations have successfully transitioned to the new environment.

The original deficiency has been independently reviewed.

Looking back, no single professional could have achieved that outcome alone.

The auditor established what was wrong. The risk manager helped determine how serious it was. The CISO developed a practical security response. The business owner helped make the transition operationally achievable.

Each contributed something different.

Cybersecurity professionals often spend considerable time developing expertise within their own disciplines. Auditors become better at evaluating controls. Risk managers become better at understanding exposure. Security leaders become better at designing protection strategies.

Those capabilities are essential.

But there is another skill that deserves equal attention: understanding how a problem looks to someone whose responsibilities are different from our own.

The auditor does not need to become a business owner. The business owner does not need to become a security engineer. The risk manager does not need to implement every control, and the CISO does not need to make every business decision.

They need to understand enough about each other's perspectives to make their collective knowledge useful.

Perhaps the most valuable question in a difficult cybersecurity meeting is not, "Who is right?"

It is, "What are we missing by looking at this problem only from our own perspective?"

Four different minds may never see a security problem in exactly the same way.

And that may be precisely what makes their combined judgement so valuable.

## References and further reading

1. National Institute of Standards and Technology (NIST). The NIST Cybersecurity Framework (CSF) 2.0. 2024. Govern function, particularly GV.RM, GV.RR and GV.OV.

2. ISO 31000:2018. Risk Management — Guidelines.

3. The Institute of Internal Auditors (IIA). Global Internal Audit Standards. 2024.

! The scenarios and conversations are hypothetical. The proposed framework and Security Decision Record are illustrative concepts. The views expressed are personal and do not represent any current or former employer.
