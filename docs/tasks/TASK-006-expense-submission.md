# Task Template

## Meta Information

- **Task ID**: `TASK-006`
- **Title**: Implement Expense Submission
- **Status**: `Not Started`
- **Priority**: `P0`
- **Created**: September 21, 2024
- **Updated**: September 21, 2024
- **Estimated Effort**: 2 days
- **Actual Effort**: 

## Related Documents

- **PRD**: docs/product/prd-main.md (FR6: Expense Submission)
- **ADR**: 
- **Dependencies**: TASK-005 (policy resolution)

## Description

Implement expense submission functionality. Users can submit expenses with date, amount, category, description. System applies policy rules: auto-reject over limit, auto-approve or manual review based on policy.

## Acceptance Criteria

- [ ] Expense model added to schema (id, userId, categoryId, amount, date, description, status, submittedAt)
- [ ] tRPC procedures for expense submission and listing
- [ ] Policy application on submission (auto-reject/approve/review)
- [ ] UI for submitting expenses and viewing status
- [ ] Status tracking: submitted → approved/rejected

## TODOs

- [ ] Add Expense model to schema
- [ ] Implement submission procedure with policy application
- [ ] Add auto-rejection for over-limit expenses
- [ ] Implement auto-approval/review routing
- [ ] Create submission UI form
- [ ] Add expense listing for users

## Progress Updates

## Completion Checklist

- [ ] All acceptance criteria met
- [ ] Code follows project standards
- [ ] Tests written and passing
- [ ] Documentation updated (if needed)
- [ ] Code review completed

## Notes

Integrate with policy resolution engine. Ensure org-scoped access.

---

**Template Version**: 1.0
**Last Updated**: September 21, 2024