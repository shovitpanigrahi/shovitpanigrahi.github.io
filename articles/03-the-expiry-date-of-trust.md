# The Expiry Date of Trust

How long should we believe a vendor security assessment?

Third-party risk | The Trust Equation

Imagine a company that completed a comprehensive security assessment of one of its software vendors in January. The documentation was satisfactory, the security controls were assessed, and the remaining risks were considered acceptable. The vendor was approved.

By September, the vendor had migrated part of its infrastructure, introduced a generative AI feature and appointed a new subprocessor. Meanwhile, the customer had expanded its use of the application to include sensitive employee information.

The vendor's security assessment was still marked as valid. Its next review was scheduled for January.

Nothing in the risk management system necessarily indicated a problem.

Yet the relationship being trusted in September was materially different from the one assessed eight months earlier.

This hypothetical situation illustrates an interesting weakness in third-party risk management: we assign expiry dates to assessments, but rarely examine the conditions under which their conclusions should expire.

## The calendar is not a security control

Periodic assessments exist for good reasons. They provide structure, establish accountability and allow security teams to manage hundreds or thousands of supplier relationships with limited resources.

An annual assessment cycle may be an entirely reasonable administrative arrangement. The difficulty begins when we confuse that arrangement with the continued validity of an assurance decision.

A vendor assessed twelve months ago is not necessarily less secure than one assessed last week. Equally, a vendor assessed last week could undergo a significant change tomorrow.

The passage of time does not automatically make a supplier more dangerous. It creates greater opportunity for the assumptions behind an earlier assessment to become outdated.

There is an important distinction here between the level of risk and our confidence in what we know about that risk.

A supplier's actual security posture may improve while our knowledge of it becomes increasingly unreliable. Conversely, we may have recent and reliable evidence confirming that a supplier presents considerable risk.

> Risk and confidence are related, but they are not interchangeable.

## What exactly did we approve?

Consider what happens during a typical vendor security assessment.

The assessor examines the proposed service, the information being processed, the supporting infrastructure, the security controls and the potential consequences of a failure. Evidence is collected and evaluated. A decision is made about whether the remaining exposure is acceptable.

That decision depends on a particular set of circumstances.

Perhaps the application processes only non-sensitive information. Perhaps it operates within a particular geographical region. Perhaps its administrators are subject to specific access restrictions, or its availability depends on an infrastructure arrangement that has been independently assessed.

These circumstances form the basis of the approval.

When they change, the original decision deserves another look.

A supplier may remain the same legal entity, retain its certifications and continue delivering a satisfactory service while the underlying risk relationship changes considerably.

This is particularly relevant to software-as-a-service providers, where new functionality can be introduced without the customer purchasing an entirely new product. An AI-powered feature, for example, could introduce additional data processing arrangements that were never considered during onboarding.

The original assessment may have been perfectly sound. Its continued application is what becomes questionable.

## The assurance freshness curve

One way to think about this problem is through what I call the Assurance Freshness Curve: an illustrative model describing how confidence in a previous security assessment may change over time.

It is not a mathematical prediction of security deterioration. Rather, it represents the continued relevance of the evidence supporting a risk decision.

Imagine two suppliers assessed on the same day.

The first provides a relatively stable service, operates within an unchanged environment and regularly supplies relevant control evidence.

The second frequently modifies its architecture, introduces new integrations and relies on an evolving network of subcontractors.

Although both assessments have the same completion date, their conclusions may remain useful for very different periods.

Fresh evidence can restore confidence. A material change can reduce it almost immediately. In some circumstances, even newly issued documentation may be insufficient if it does not cover the service or environment currently being used.

The useful life of assurance, therefore, depends on more than its age.

Three considerations are particularly important:

- Evidence freshness: How recently were the relevant controls examined?

- Environmental change: Has anything changed that could affect those controls or their applicability?

- Business exposure: Has the organisation's reliance on the supplier, or the sensitivity of the information involved, changed?

Together, these considerations help determine whether the original assurance decision remains defensible.

## The changes nobody is watching

Third-party monitoring frequently concentrates on developments within the supplier: security incidents, vulnerabilities, financial difficulties or changes in ownership.

However, the customer can invalidate an earlier assessment without the supplier changing anything at all.

Consider an application originally approved for internal project coordination. Over time, employees begin storing customer records, commercially sensitive documents and operational information within it.

The supplier's security controls might remain identical. Its infrastructure might be unchanged. Its latest independent audit might contain no significant findings.

Nevertheless, the organisation's exposure has increased.

This is why monitoring the supplier alone cannot provide a complete picture of third-party risk. Organisations must also monitor how they use the supplier.

NIST's cybersecurity supply chain guidance recognises the importance of both scheduled reviews and reassessment triggers arising from changes in the risk environment.[1] The Cybersecurity Framework 2.0 similarly treats supplier risk management as an activity that continues throughout the relationship.[2]

The practical challenge is connecting these principles to everyday business decisions.

A procurement amendment, an expanded data integration or a new product capability should be capable of initiating a security review when it materially changes the basis of the previous approval.

## Reassess the change, not necessarily the entire supplier

There is a reasonable objection to this approach.

If every change requires another security assessment, security teams will quickly become overwhelmed. Business owners will experience unnecessary delays, and suppliers will spend considerable time responding to repetitive requests.

The solution is proportionate reassessment.

If a vendor introduces an AI feature, the immediate questions may concern data processing, model providers, retention arrangements and whether customer information is used for training. Repeating an entire assessment of physical security, password requirements and unrelated controls may add little value.

Similarly, if the customer expands its use of a service to include sensitive information, the review should concentrate on whether the existing controls remain appropriate for the increased exposure.

A material change should initiate a review of the affected assumptions. The extent of that review should depend on the potential consequences.

Where uncertainty is significant, a broader reassessment may be necessary. Where the change is limited and well understood, targeted evidence may be sufficient.

The objective is to maintain confidence without creating an assessment programme that consumes more resources than the risks justify.

## Giving trust a conditional lifespan

A useful addition to the traditional vendor risk register would be a short record of the assumptions supporting each significant approval.

Alongside the next assessment date, organisations could document:

- The approved service, data categories and intended business use.

- The evidence and controls on which the decision depends.

- The changes that would require the decision to be reconsidered.

- The person responsible for identifying and escalating those changes.

This would transform an assessment from a completed administrative activity into a decision whose continued validity can be examined.

Periodic reviews would remain important. They can identify developments that were never reported or detected through ongoing monitoring. Independent assurance would also remain necessary; monitoring activities cannot establish the effectiveness of every security control.

But the scheduled review would become a backstop rather than the sole mechanism for reconsidering trust.

## A better question

When reviewing a vendor risk register, it is natural to ask how many assessments are complete, how many are overdue and when the next review is scheduled.

Perhaps another question deserves equal attention:

> What would have to change for us to stop relying on this assessment?

If an organisation cannot answer that question, it may know when the assessment expires without knowing when its conclusions cease to be reliable.

Trust in a supplier should survive the calendar only for as long as the evidence and circumstances continue to justify it.

## References and further reading

National Institute of Standards and Technology (NIST). Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations. SP 800-161 Rev. 1, Update 1, Appendix G, Section G.2.4, Monitor.

National Institute of Standards and Technology (NIST). The NIST Cybersecurity Framework (CSF) 2.0. 2024. GV.SC-07 and GV.SC-09.
