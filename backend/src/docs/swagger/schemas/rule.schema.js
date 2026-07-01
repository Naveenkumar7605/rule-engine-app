/**
 * @swagger
 *
 * components:
 *
 *   schemas:
 *
 *     Condition:
 *       type: object
 *       properties:
 *         field:
 *           type: string
 *           example: customer.name
 *
 *         operator:
 *           type: string
 *           example: ==
 *
 *         value:
 *           type: string
 *           example: naveen
 *
 *
 *     Rule:
 *       type: object
 *
 *       properties:
 *
 *         name:
 *           type: string
 *           example: TN Rule
 *
 *         logicalOperator:
 *           type: string
 *           example: AND
 *
 *         conditions:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Condition'
 *
 *         result:
 *           type: integer
 *           example: 500000
 */
