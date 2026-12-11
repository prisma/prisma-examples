import { appRoot, resolve } from '@prisma/composer'
import { postgres } from '@prisma/composer-prisma-cloud/orm'

import { databaseContract } from './src/prisma/composer.ts'
import service from './src/service.ts'

export default appRoot('prisma-compute-hono', ({ environment, provision }) => {
  const database = provision(
    postgres({
      name: 'database',
      contract: databaseContract,
      config: 'prisma.config.ts',
      targetRef: resolve([environment.name], ([name]) =>
        name === 'production' ? 'production' : '@contract',
      ),
    }),
  )

  provision(service, {
    id: 'web',
    deps: { db: database },
  })
})
