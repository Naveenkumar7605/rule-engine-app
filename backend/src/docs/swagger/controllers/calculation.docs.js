/**
 * @swagger
 *
 * tags:
 *   - name: Calculation
 *     description: Calculate Result
 */

/**
 * @swagger
 *
 * /calculate:
 *   post:
 *     summary: Calculate Amount
 *     tags: [Calculation]
 *     requestBody:
 *       required: true
 *       content:
 *          application/json:
 *             schema:
 *               $ref: '#/components/schemas/Calculation'
 *
 *     responses:
 *        200:
 *           description: Success
 */
