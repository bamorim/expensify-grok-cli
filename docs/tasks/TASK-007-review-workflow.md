# Task Template

## Meta Information

- **Task ID**: `TASK-007`
- **Title**: Implement Review Workflow
- **Status**: `Not Started`
- **Priority**: `P0`
- **Created**: September 21, 2024
- **Updated**: September 21, 2024
- **Estimated Effort**: 1.5 days
- **Actual Effort**: 

## Related Documents

- **PRD**: docs/product/prd-main.md (FR7: Review Workflow)
- **ADR**: 
- **Dependencies**: TASK-006 (expense submission)

## Description

Implement the review workflow for expenses requiring manual review. Reviewers can view assigned expenses, approve/reject with optional comments. Update expense status accordingly.

## Acceptance Criteria

- [ ] Review model added to schema (id, expenseId, reviewerId, decision, comment, reviewedAt)
- [ ] tRPC procedures for viewing pending reviews and submitting decisions
- [ ] UI for reviewers to manage reviews
- [ ] Status updates on expense after review
- [ ] Notification or listing of pending reviews

## TODOs

- [ ] Add Review model to schema
- [ ] Implement procedures for getting pending reviews
- [ ] Add approve/reject procedures with comment support
- [ ] Update expense status on review completion
- [ ] Create review UI (list pending, approve/reject forms)
- [ ] Add reviewer assignment logic (for now, admins can review)

## Progress Updates

## Completion Checklist

- [ ] All acceptance criteria met
- [ ] Code follows project standards
- [ ] Tests written and passing
- [ ] Documentation updated (if needed)
- [ ] Code review completed

## Notes

For simplicity, allow admins to review all org expenses. Later can add specific reviewer roles.

---

**Template Version**: 1.0
**Last Updated**: September 21, 2024