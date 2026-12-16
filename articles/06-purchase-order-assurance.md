# The Purchase Order That Bought a Different Service

Why cybersecurity assurance should follow what the business actually purchases, not just what it originally intended to buy.

Third-party risk

Imagine a business team looking to purchase a cloud-based reporting platform.

The procurement request is raised, the vendor completes its security assessment, supporting evidence is reviewed, and the engagement receives security approval.

A few weeks later, during commercial negotiations, the supplier offers an enterprise subscription. It includes additional integrations, AI-powered analytics, automated data processing and a few other features at an attractive price.

The business sees additional value. Procurement sees a better commercial arrangement. The supplier sees a successful sale.

The purchase order is issued.

From a cybersecurity perspective, however, something fundamental has changed.

The organisation may have purchased a service that is materially different from the one it assessed.

And nobody necessarily did anything wrong.

Each team performed its individual responsibilities. What was missing was a control connecting those responsibilities.

## 1. A vendor approval is not a product approval

One of the more dangerous assumptions in third-party risk management is that an approved vendor automatically becomes an approved supplier for any future engagement.

Consider a hypothetical software provider offering the following services:

| Service | Intended functionality | Potential security considerations |
|---|---|---|
| Standard Analytics | Aggregated business reporting | Limited data exposure |
| Enterprise Analytics | Employee-level reporting | Personal information processing |
| AI Analytics | Predictive insights and automated recommendations | AI governance and model-related risks |
| Managed Analytics | Supplier-managed data processing | Privileged access and operational dependency |

All four services belong to the same supplier. They may even operate under the same brand and commercial agreement.

However, their security implications can be significantly different.

A security assessment performed for Standard Analytics cannot automatically establish the acceptability of Managed Analytics.

The supplier's identity remains unchanged, but the organisation's exposure does not.

This is why security assurance should be associated with the specific engagement, service, deployment model, data flows and intended use, rather than relying solely on the vendor's name.

## 2. Understanding what the business actually purchased

A procurement transaction typically involves several documents and records, each serving a different purpose.

The security intake describes what the business intends to use. The statement of work defines the activities and deliverables. The commercial quotation describes the products and licensing arrangements. The purchase order records the authorised purchase.

Individually, these documents may be entirely accurate.

The challenge is whether they remain consistent with one another.

| Procurement record | What security should establish |
|---|---|
| Security intake | What was originally assessed? |
| Statement of work | What activities will the supplier perform? |
| Commercial quotation | Which products and capabilities are included? |
| Purchase order | What has the organisation authorised for purchase? |
| Subscription entitlements | What functionality will actually become available? |
| Deployment configuration | What functionality will ultimately be enabled? |

A purchase order might contain nothing more than a product name, subscription identifier, quantity and price.

That information alone may not reveal whether the purchased service introduces new data flows, integrations or administrative capabilities.

Security teams should therefore use the purchase order as a starting point for reconciliation, supported by the underlying contractual and technical documentation.

## 3. The security significance of a product identifier

Product identifiers, stock keeping units (SKUs), subscription tiers and service codes are generally viewed as commercial information.

They can also provide useful security signals.

Imagine that the following subscription identifiers appear at different stages of an engagement.

- Assessed product: ANALYTICS-STD

- Ordered product: ANALYTICS-ENT-AI

The difference may look insignificant within a procurement system.

However, the second subscription might introduce external model processing, additional subprocessors, automated decision-making or broader access to organisational information.

Conversely, a change in product identifier might simply reflect a renewal, regional pricing arrangement or administrative change with no security implications.

The identifier itself is not the risk. It is a signal that the underlying service should be examined.

A targeted review should establish whether the change affects:

- Data classification and processing activities.

- Hosting locations and subprocessors.

- System connectivity and access privileges.

- AI-enabled functionality.

- Security responsibilities and contractual commitments.

- Business criticality and recovery dependencies.

This allows security teams to investigate meaningful changes without unnecessarily reassessing every commercial amendment.

## 4. Purchasing a capability is different from authorising its use

Modern software subscriptions frequently include functionality beyond the organisation's immediate requirements.

A business might purchase an enterprise package because it offers better pricing, even though it only intends to use a small portion of the available functionality.

Consider an enterprise collaboration platform that includes AI assistants, external file sharing, workflow automation and third-party integrations.

The organisation may initially approve only its core collaboration capabilities.

What happens when the remaining features become available to administrators or end users?

The distinction between purchased, provisioned, enabled and approved functionality becomes important.

An organisation may legitimately purchase an enterprise subscription without authorising every included feature. However, that approach depends on whether unapproved capabilities can be effectively restricted.

Where appropriate, organisations should consider configuration restrictions, role-based permissions, administrative approvals and monitoring mechanisms to prevent unintended activation.

A commercial entitlement should not automatically become a security entitlement.

## 5. The Procurement-to-Assurance Alignment Model

One way to address this problem is to introduce a lightweight reconciliation mechanism connecting the commercial and security lifecycles.

I propose a conceptual model based on five points of alignment:

| Alignment point | Question to answer |
|---|---|
| Assessed scope | What did cybersecurity originally evaluate? |
| Contracted scope | What has the supplier legally committed to deliver? |
| Purchased scope | What products and services has the business ordered? |
| Provisioned scope | What capabilities has the supplier made available? |
| Activated scope | What capabilities are enabled and being used? |

The objective is not to ensure that all five scopes are identical. That would be unrealistic in many commercial arrangements.

Instead, the objective is to ensure that material differences are understood, evaluated and appropriately authorised.

For example, purchasing a broader subscription may be acceptable where unassessed functionality remains disabled and cannot be activated without further approval.

Similarly, adding a new integration may require a targeted technical review rather than repeating the entire supplier assessment.

The model provides a way to maintain traceability between the original security decision and the evolving business engagement.

## 6. Not every discrepancy requires another assessment

If every change in a purchase order automatically triggers a full security assessment, the process can quickly become an unnecessary obstacle to procurement.

A more proportionate approach is to classify discrepancies according to their potential impact.

| Commercial or service change | Suggested response |
|---|---|
| Price adjustment with no scope change | Record the change where necessary |
| Additional licences for an existing approved use | Confirm that users, data and exposure remain within approved boundaries |
| New subscription tier with restricted additional features | Validate restrictions and document approval conditions |
| New AI-enabled functionality | Conduct a targeted AI and data risk review |
| New hosting region or material subprocessor | Review applicable privacy, security and contractual implications |
| New privileged access or sensitive data processing | Reassess the affected engagement scope |
| Materially different product or deployment model | Consider a comprehensive security assessment |

The appropriate response depends on the organisation's risk appetite, contractual obligations and the nature of the change.

The purpose of reconciliation is not to create more assessments. It is to identify when an existing assessment is no longer sufficient.

## 7. Who owns the gap?

Procurement cannot reasonably be expected to independently evaluate every cybersecurity implication of a commercial change.

Equally, cybersecurity teams cannot be expected to manually monitor every purchase order issued across a large organisation.

This requires shared responsibilities.

The business owner should communicate changes in intended use. Procurement should identify relevant changes in commercial scope. The supplier should provide accurate product and service information. Cybersecurity should evaluate material changes in exposure. System administrators should ensure that actual configurations remain within authorised boundaries.

Legal and privacy teams may also need to participate where contractual or data processing obligations change.

A practical implementation could involve linking the procurement record to the corresponding security assessment, maintaining approved product identifiers and introducing notifications when relevant service attributes change.

More mature organisations could integrate these checks into their procurement platforms and security workflows.

The objective is to make the process systematic rather than dependent on someone remembering to send an email.

## 8. Introduce a control before activation

There is a useful distinction between the decision to purchase a service and the decision to introduce it into the organisation's technology environment.

Ideally, material security concerns should be addressed before contractual or financial commitments are made. A pre-activation control provides an additional opportunity to detect discrepancies before the service begins processing organisational information.

Before activation, the organisation could establish whether:

- The purchased service matches the authorised engagement.

- Material scope changes have been evaluated.

- Contractual security requirements remain applicable.

- Unapproved functionality is appropriately restricted.

- Required remediation and approval conditions have been addressed.

- The business owner understands any remaining restrictions.

Where discrepancies remain unresolved, the organisation may restrict activation, seek clarification or follow its authorised risk exception process.

This is a final assurance checkpoint, not a substitute for earlier due diligence.

## Closing thoughts

Third-party risk management often concentrates on understanding whether a supplier can be trusted.

Procurement introduces an equally important question: what exactly are we trusting that supplier to do?

The answer may change between the initial business request, commercial negotiations, contractual commitments and actual service activation.

A completed security assessment is valuable, but its conclusions remain meaningful only within the conditions and assumptions under which it was performed.

Perhaps the most useful question a security team can ask before closing an assessment is not simply whether the vendor has been approved.

It is whether the organisation is still buying what the security team assessed.

Because sometimes, the most consequential change to an organisation's third-party risk exposure is not introduced through a security incident or a technical vulnerability.

It is introduced through an ordinary procurement transaction.

## Further reading

- NIST Cybersecurity Framework (CSF) 2.0 — Cybersecurity Supply Chain Risk Management (GV.SC).

- NIST SP 800-161 Rev. 1, Update 1 — Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations.

- NIST SP 1326 — Cybersecurity Supply Chain Risk Management: Due Diligence Assessment Quick-Start Guide.

! This article reflects personal professional perspectives and uses hypothetical scenarios. The proposed model is illustrative and does not represent an official industry standard or the views of any employer.
