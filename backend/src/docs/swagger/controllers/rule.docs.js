/**
 * @swagger
 *
 * tags:
 *   - name: Rules
 *     description: Rule Management APIs
 */

/**
 * @swagger
 *
 * /rules:
 *   get:
 *     summary: Get all Rules
 *     tags: [Rules]
 *     responses:
 *       200:
 *         description: Success
 */

/**
 * @swagger
 *
 * /rules/{id}:
 *   get:
 *     summary: Get Rule By Id
 *     tags: [Rules]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *            type: string
 *     responses:
 *       200:
 *         description: Success
 */

/**
 * @swagger
 *
 * /rules:
 *   post:
 *     summary: Create Rule
 *     tags: [Rules]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *            schema:
 *              $ref: '#/components/schemas/Rule'
 *     responses:
 *       201:
 *         description: Rule Created
 */

/**
 * @swagger
 *
 * /rules/{id}:
 *   put:
 *     summary: Update Rule
 *     tags: [Rules]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *            type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *            schema:
 *              $ref: '#/components/schemas/Rule'
 *     responses:
 *       200:
 *         description: Updated Successfully
 */

/**
 * @swagger
 *
 * /rules/{id}:
 *   delete:
 *     summary: Delete Rule
 *     tags: [Rules]
 *     responses:
 *       200:
 *         description: Deleted Successfully
 */
