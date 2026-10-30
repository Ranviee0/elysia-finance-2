import { t } from "elysia";

import { __transformDate__ } from "./__transformDate__";

import { __nullable__ } from "./__nullable__";

export const CategoryPlain = t.Object(
  {
    id: t.Integer(),
    name: t.String(),
    categoryType: t.String({
      description: `Empty until categories are actually classified — the 46 rows that predate
this field have no meaningful value to backfill with.`,
    }),
    color: t.String(),
    userId: t.Integer(),
  },
  { additionalProperties: false },
);

export const CategoryRelations = t.Object(
  {
    user: t.Object(
      {
        id: t.Integer(),
        username: t.String(),
        passwordHash: t.String(),
        createdAt: t.Date(),
      },
      { additionalProperties: false },
    ),
    transactions: t.Array(
      t.Object(
        {
          id: t.Integer(),
          type: t.Union(
            [
              t.Literal("TRANSFER_IN"),
              t.Literal("TRANSFER_OUT"),
              t.Literal("INCOME"),
              t.Literal("EXPENSE"),
            ],
            { additionalProperties: false },
          ),
          amount: t.Number(),
          creationTime: t.Date(),
          transactionTime: t.Date(),
          note: __nullable__(t.String()),
          categoryId: __nullable__(t.Integer()),
          userId: t.Integer(),
        },
        { additionalProperties: false },
      ),
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
);

export const CategoryPlainInputCreate = t.Object(
  {
    name: t.String(),
    categoryType: t.Optional(
      t.String({
        description: `Empty until categories are actually classified — the 46 rows that predate
this field have no meaningful value to backfill with.`,
      }),
    ),
    color: t.String(),
  },
  { additionalProperties: false },
);

export const CategoryPlainInputUpdate = t.Object(
  {
    name: t.Optional(t.String()),
    categoryType: t.Optional(
      t.String({
        description: `Empty until categories are actually classified — the 46 rows that predate
this field have no meaningful value to backfill with.`,
      }),
    ),
    color: t.Optional(t.String()),
  },
  { additionalProperties: false },
);

export const CategoryRelationsInputCreate = t.Object(
  {
    user: t.Object(
      {
        connect: t.Object(
          {
            id: t.Integer({ additionalProperties: false }),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
    transactions: t.Optional(
      t.Object(
        {
          connect: t.Array(
            t.Object(
              {
                id: t.Integer({ additionalProperties: false }),
              },
              { additionalProperties: false },
            ),
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
);

export const CategoryRelationsInputUpdate = t.Partial(
  t.Object(
    {
      user: t.Object(
        {
          connect: t.Object(
            {
              id: t.Integer({ additionalProperties: false }),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
      transactions: t.Partial(
        t.Object(
          {
            connect: t.Array(
              t.Object(
                {
                  id: t.Integer({ additionalProperties: false }),
                },
                { additionalProperties: false },
              ),
              { additionalProperties: false },
            ),
            disconnect: t.Array(
              t.Object(
                {
                  id: t.Integer({ additionalProperties: false }),
                },
                { additionalProperties: false },
              ),
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
);

export const CategoryWhere = t.Partial(
  t.Recursive(
    (Self) =>
      t.Object(
        {
          AND: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          NOT: t.Union([Self, t.Array(Self, { additionalProperties: false })]),
          OR: t.Array(Self, { additionalProperties: false }),
          id: t.Integer(),
          name: t.String(),
          categoryType: t.String({
            description: `Empty until categories are actually classified — the 46 rows that predate
this field have no meaningful value to backfill with.`,
          }),
          color: t.String(),
          userId: t.Integer(),
        },
        { additionalProperties: false },
      ),
    { $id: "Category" },
  ),
);

export const CategoryWhereUnique = t.Recursive(
  (Self) =>
    t.Intersect(
      [
        t.Partial(
          t.Object(
            {
              id: t.Integer(),
              userId_name: t.Object(
                { userId: t.Integer(), name: t.String() },
                { additionalProperties: false },
              ),
            },
            { additionalProperties: false },
          ),
          { additionalProperties: false },
        ),
        t.Union(
          [
            t.Object({ id: t.Integer() }),
            t.Object({
              userId_name: t.Object(
                { userId: t.Integer(), name: t.String() },
                { additionalProperties: false },
              ),
            }),
          ],
          { additionalProperties: false },
        ),
        t.Partial(
          t.Object({
            AND: t.Union([
              Self,
              t.Array(Self, { additionalProperties: false }),
            ]),
            NOT: t.Union([
              Self,
              t.Array(Self, { additionalProperties: false }),
            ]),
            OR: t.Array(Self, { additionalProperties: false }),
          }),
          { additionalProperties: false },
        ),
        t.Partial(
          t.Object(
            {
              id: t.Integer(),
              name: t.String(),
              categoryType: t.String({
                description: `Empty until categories are actually classified — the 46 rows that predate
this field have no meaningful value to backfill with.`,
              }),
              color: t.String(),
              userId: t.Integer(),
            },
            { additionalProperties: false },
          ),
        ),
      ],
      { additionalProperties: false },
    ),
  { $id: "Category" },
);

export const CategorySelect = t.Partial(
  t.Object(
    {
      id: t.Boolean(),
      name: t.Boolean(),
      categoryType: t.Boolean(),
      color: t.Boolean(),
      user: t.Boolean(),
      userId: t.Boolean(),
      transactions: t.Boolean(),
      _count: t.Boolean(),
    },
    { additionalProperties: false },
  ),
);

export const CategoryInclude = t.Partial(
  t.Object(
    { user: t.Boolean(), transactions: t.Boolean(), _count: t.Boolean() },
    { additionalProperties: false },
  ),
);

export const CategoryOrderBy = t.Partial(
  t.Object(
    {
      id: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      name: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      categoryType: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      color: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
      userId: t.Union([t.Literal("asc"), t.Literal("desc")], {
        additionalProperties: false,
      }),
    },
    { additionalProperties: false },
  ),
);

export const Category = t.Composite([CategoryPlain, CategoryRelations], {
  additionalProperties: false,
});

export const CategoryInputCreate = t.Composite(
  [CategoryPlainInputCreate, CategoryRelationsInputCreate],
  { additionalProperties: false },
);

export const CategoryInputUpdate = t.Composite(
  [CategoryPlainInputUpdate, CategoryRelationsInputUpdate],
  { additionalProperties: false },
);
