# Task Template

## Meta Information

- **Task ID**: `TASK-002`
- **Title**: Extend User Management for Organizations
- **Status**: `Not Started`
- **Priority**: `P1`
- **Created**: September 21, 2024
- **Updated**: September 21, 2024
- **Estimated Effort**: 2 days
- **Actual Effort**: 

## Related Documents

- **PRD**: docs/product/prd-main.md (FR1: User Management, FR2: Organization Management)
- **ADR**: 
- **Dependencies**: TASK-001 (organization CRUD)

## Description

Extend user management to support organizations: user registration with org creation, email invitations to join orgs, role-based access (Admin/Member), and membership management. Magic auth is already setup.

## Acceptance Criteria

- [ ] Users can register and automatically create/join organizations
- [ ] Admins can invite users via email to join organization
- [ ] Users can accept invitations and become members
- [ ] Role-based access control implemented (Admin vs Member)
- [ ] Membership model and relationships working
- [ ] UI for organization selection and member management

## TODOs

- [ ] Add Membership model to schema (userId, orgId, role, invitedAt, joinedAt)
- [ ] Extend user signup to create organization
- [ ] Implement invitation system (generate tokens, send emails)
- [ ] Add invitation acceptance endpoint
- [ ] Implement role-based guards in tRPC
- [ ] Create UI for inviting users and managing memberships
- [ ] Add organization selection/switching UI

## Progress Updates

## Completion Checklist

- [ ] All acceptance criteria met
- [ ] Code follows project standards
- [ ] Tests written and passing
- [ ] Documentation updated (if needed)
- [ ] Code review completed

## Notes

Authentication is already working with NextAuth magic links. Focus on org-specific user management.

---

**Template Version**: 1.0
**Last Updated**: September 21, 2024