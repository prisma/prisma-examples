import { appRoot, resolve } from "@prisma/composer";
import { postgres } from "@prisma/composer-prisma-cloud/orm";

import { appContract } from "./src/prisma/composer.ts";
import app from "./service.ts";

export default appRoot("dev-shelf-frontend", ({ environment, provision }) => {
  // A Prisma Postgres database per deploy. Composer applies the committed
  // migrations in ./migrations before the app starts.
  const database = provision(
    postgres({
      name: "database",
      contract: appContract,
      config: "./prisma.config.ts",
      // Production migrates to the committed `production` ref; previews to the emitted contract.
      targetRef: resolve([environment.name], ([name]) =>
        name === "production" ? "production" : "@contract",
      ),
    }),
    { id: "database" },
  );

  provision(app, { deps: { db: database } });
});
