# What Happens When Your Cloud Provider Cannot Recover You?

Understanding where cloud provider resilience ends and business recovery responsibility begins.

Cloud resilience

Imagine an organisation that has spent the last three years migrating its critical business applications to the cloud. Its infrastructure is distributed across availability zones, its cloud provider maintains internationally recognised security certifications, and its service agreements include availability commitments.

From a technology perspective, the organisation appears to be in a reasonably strong position.

Then a major disruption occurs.

The cloud provider eventually restores its affected infrastructure. The services become available again, and the incident status page confirms that the underlying issue has been resolved.

Yet the organisation cannot resume its business operations.

Application dependencies remain unavailable. Some transactions are incomplete. Identity services are not functioning as expected. Recovery teams discover that restoring the application requires more than simply restarting the infrastructure on which it operates.

> The cloud provider has recovered its services. The customer has not recovered its business.

That distinction deserves considerably more attention in cloud governance.

## The assumption we rarely challenge

One of the most attractive aspects of cloud computing is the ability to benefit from infrastructure capabilities that would be expensive and difficult for individual organisations to build independently.

Geographical redundancy, automated failover, distributed storage and managed infrastructure can significantly improve technology resilience.

However, these capabilities can also create a misleading sense of preparedness.

An organisation may assume that because its cloud provider operates resilient infrastructure, the applications and business processes hosted on that infrastructure are equally resilient.

They are not necessarily the same thing.

A cloud provider can maintain highly available storage services while a customer accidentally deletes critical business records. A provider can offer multiple availability zones while an application remains dependent on a single database instance. A provider can restore its infrastructure while a customer's compromised credentials prevent administrators from accessing their recovery environment.

In each case, the provider's resilience capabilities may be functioning as designed.

The customer's recovery arrangements are where the weakness exists.

Cloud adoption changes the distribution of recovery responsibilities. It does not remove the organisation's obligation to understand and manage them.

## Availability is not recoverability

Cloud service agreements frequently contain commitments relating to service availability. These commitments are important, but they should not be confused with guarantees of business recovery.

Consider a hypothetical service with a monthly availability commitment of 99.9%.

Over a 30-day month, the remaining 0.1% corresponds to approximately 43 minutes. However, this arithmetic does not establish a guaranteed maximum duration for an individual outage. Actual SLA calculations, exclusions and remedies depend on the applicable service agreement.

More importantly, the availability commitment does not necessarily tell the customer:

- How long it will take to restore a corrupted application database.

- Whether deleted information can be recovered.

- Whether dependent services will become available in the required sequence.

- How much business data could be lost.

- Whether recovered systems can be trusted following a cybersecurity incident.

- When employees and customers will be able to resume normal operations.

Availability describes whether a service is accessible under defined conditions. Recoverability describes whether a system, its information and its supporting processes can be restored following disruption.

Business continuity goes further. It considers whether the organisation can continue delivering its important products and services at an acceptable level.

These are related capabilities, but they answer different questions.

A service-level agreement may establish a commercial commitment. It is not, by itself, a business continuity strategy.

## The recovery responsibilities nobody mapped

The shared responsibility model is widely discussed in cloud security, particularly in relation to infrastructure protection, access management, data security and configuration.

Its implications for disaster recovery deserve the same attention.

Depending on whether an organisation consumes infrastructure, platform or software services, the cloud provider may manage different elements of the technology stack.

However, even when the provider manages most of the underlying technology, the customer still needs to understand how the service supports its business operations, what recovery commitments exist and what happens when those commitments are insufficient.

Consider a cloud-hosted order management application.

Recovering that application may require the availability of its database, authentication services, encryption keys, network connectivity, payment integrations, application configurations and external logistics platforms.

The cloud provider may be responsible for restoring some of these components. The customer may be responsible for others. Several dependencies may belong to entirely different suppliers.

The difficulty emerges when everyone understands their individual responsibilities but nobody understands the complete recovery sequence.

An organisation can therefore have multiple resilient components without having a demonstrably resilient business service.

## The Cloud Recovery Accountability Framework

I would approach cloud recovery assurance through five distinct layers of accountability.

The purpose of this framework is to move beyond the broad question of whether a cloud provider has disaster recovery capabilities and examine what must actually happen for a business service to recover.

### Layer 1 — Infrastructure recovery

This layer concerns the restoration of the underlying computing, storage, networking and managed infrastructure services.

The cloud provider will generally have significant responsibility here, although the customer's architectural choices determine how effectively its workloads can benefit from those capabilities.

The important question is whether the infrastructure required by the application will be available within the business's recovery expectations.

### Layer 2 — Workload recovery

Infrastructure availability does not automatically restore an application.

Application configurations, deployment artefacts, runtime environments, databases and supporting services may need to be rebuilt, restarted or recovered in a particular sequence.

Responsibility depends on the service model and contractual arrangements.

The organisation needs to understand whether its workload recovery procedures have been demonstrated rather than merely documented.

### Layer 3 — Data recovery

This layer examines whether business information can be restored to a usable, sufficiently accurate and trustworthy state.

Backup retention, replication, recovery points, encryption key availability and restoration testing all become relevant.

Replication deserves particular attention. A mechanism that rapidly copies legitimate changes may also propagate unwanted deletions or corrupted information.

The existence of replicated data should therefore not be treated as equivalent to having an independently recoverable backup.

### Layer 4 — Dependency recovery

Applications rarely operate independently.

Identity platforms, DNS services, external APIs, payment processors, telecommunications providers and other cloud services may all be necessary for an application to function.

Recovering individual components without understanding their dependencies can result in systems that are technically available but operationally unusable.

This layer requires the organisation to examine recovery sequencing, shared dependencies and potential common points of failure.

### Layer 5 — Business recovery

The final layer concerns the outcome that matters most to the organisation.

Can customers place orders? Can employees access essential systems? Can financial transactions be processed correctly? Can the organisation fulfil its contractual and regulatory obligations?

Business recovery requires more than a technical declaration that infrastructure has been restored.

It requires validation that the business service is capable of delivering its intended outcome.

The organisation may delegate responsibility for restoring technology. Accountability for determining whether its business can operate remains with the organisation.

## The problem with recovery objectives that exist in isolation

Suppose an organisation establishes a four-hour Recovery Time Objective for a critical application.

The application depends on a managed database, an external identity platform and a third-party payment service.

Each component has its own recovery arrangements. Some recovery activities can occur simultaneously, while others must occur sequentially.

Even if every supplier meets its individual commitments, the complete business service may still fail to recover within four hours.

The organisation must also account for incident detection, recovery activation, dependency restoration, application validation and business readiness.

> A recovery objective is meaningful only when the complete recovery architecture can support it.

This is why supplier recovery commitments should be evaluated against the requirements of the business services they support, rather than assessed independently.

A supplier's recovery capability may be entirely reasonable for its service and still be inadequate for a particular customer's business needs.

## What if the recovery environment depends on the same things?

Cloud disaster recovery architectures often rely on geographical separation.

Deploying workloads across multiple availability zones or regions can reduce exposure to certain infrastructure failures. However, geographical separation does not automatically establish independence.

Primary and recovery environments may still rely on the same identity provider, administrative credentials, encryption key management service, deployment pipeline or cloud management capabilities.

A disruption affecting one of these shared dependencies could undermine both environments.

The organisation may have two locations but only one effective recovery mechanism.

Recovery assurance should therefore examine which failure scenarios the architecture can withstand, rather than relying solely on the number of regions, availability zones or backup locations.

Redundancy is valuable when the redundant components are sufficiently independent of the failure being considered.

## Testing the responsibility boundaries

Traditional disaster recovery testing often focuses on demonstrating that a particular application can be restored under predefined conditions.

A more informative cloud recovery exercise would also challenge the assumptions on which that restoration depends.

Can the recovery team access its environment if the primary identity platform is unavailable? Can backups be restored if the original administrative account has been compromised? Are deployment configurations and encryption keys independently recoverable? Can the organisation coordinate recovery when the cloud provider's management interface is unavailable?

These questions expose dependencies that may remain invisible during routine recovery exercises.

Not every organisation needs to simulate every possible cloud failure. Testing should be proportionate to business criticality, architectural complexity and the consequences of prolonged disruption.

However, recovery exercises should provide evidence that the organisation understands where its own responsibilities begin, where supplier responsibilities end and how those responsibilities work together during a disruption.

## Recovering the business, not just the cloud

Cloud providers have transformed what organisations can achieve in terms of scalability, availability and infrastructure resilience.

But these capabilities are building blocks.

They become meaningful business resilience only when applications, information, dependencies, people and recovery procedures are designed to work together.

The most important question during a cloud resilience assessment is not simply whether the provider can recover its infrastructure.

It is whether the organisation can recover its business when the provider has done everything it is responsible for doing.

Because the moment the cloud provider declares its incident resolved may be the moment the customer's real recovery work begins.

## References

- NIST Cybersecurity Framework (CSF) 2.0 — Recover (RC) and Cybersecurity Supply Chain Risk Management (GV.SC).

- ISO 22301:2019 — Security and resilience: Business continuity management systems.

- Cloud Security Alliance — Security Guidance for Critical Areas of Focus in Cloud Computing, Version 5.

! Disclaimer: This article reflects personal professional perspectives and uses hypothetical scenarios. The proposed framework is illustrative and does not represent an official industry standard or the views of any employer.
