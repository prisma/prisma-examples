import { appRoot, resolve } from '@prisma/composer'
import { postgres } from '@prisma/composer-prisma-cloud/orm'

import { databaseContract } from './src/prisma/composer'
import service from './src/service'

export default appRoot('prisma-compute-tanstack-start', ({ environment, provision }) => {
  const database = provision(
    postgres({
      name: 'database',
      contract: databaseContract,
      config: 'prisma.config.ts',
      // Production migrates to the committed `production` ref; previews to the emitted contract.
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
