/**
 * Environments page (`/docs/environments`): what the running build was built
 * with, such as `staging`, `web-vite` and the mocked API, and a table of the
 * template's deployments, with the one serving this page marked.
 *
 * `deployments` lists the template repo's own sites, so a repo made from the
 * template replaces it with its own.
 */

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@repo/ui/shadcn/card';
import { getEnvironmentVariables } from '../../config/environment';

const docsUrl =
  'https://github.com/andrej-kolic/turborepo-react-starter/blob/main/docs/template';

// Each GitHub environment can set its own APP_REACT_API_URL; none does, so
// every stage ships the mocked API from packages/web/.env.
const deployments = [
  { stage: 'production', url: 'https://trs.andrejkolic.com', api: 'mock' },
  { stage: 'staging', url: 'https://trs-staging.andrejkolic.com', api: 'mock' },
  { stage: 'development', url: 'https://trs-dev.andrejkolic.com', api: 'mock' },
] as const;

function apiLabel(api: string) {
  return api === 'mock' ? 'Mocked in the browser' : api;
}

export function EnvironmentsPage() {
  const { BUILD_ENVIRONMENT, BUNDLER, APP_REACT_API_URL } =
    getEnvironmentVariables();
  // The same test optional-features.ts uses to load Sentry. Only whether it
  // is set is shown, never the DSN.
  const errorReporting = Boolean(
    import.meta.env.PROD && import.meta.env.APP_REACT_SENTRY_DSN,
  );

  const thisBuild = [
    ['Stage', BUILD_ENVIRONMENT],
    ['Bundler', BUNDLER],
    ['API', apiLabel(APP_REACT_API_URL)],
    ['Error reporting', errorReporting ? 'On' : 'Off'],
  ];

  return (
    <section
      className="space-y-6 sm:pt-4"
      aria-label="Environments"
      data-testid="environments-page"
    >
      <div className="space-y-3">
        <h1 className="sm:text-4xl">Environments</h1>
        <p className="max-w-xl text-lg text-foreground/75">
          What this build runs with, and where each stage is deployed.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2>This build</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid max-w-md grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-sm">
            {thisBuild.map(([term, value]) => (
              <div key={term} className="contents">
                <dt className="text-foreground/75">{term}</dt>
                <dd className="font-medium break-all">{value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
        <CardFooter className="text-sm text-foreground/75">
          <p>
            To add a variable, see{' '}
            <a href={`${docsUrl}/env.md`}>Add an env variable</a>.
          </p>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2>Deployments</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-foreground/75">
              <tr className="border-b">
                <th className="py-2 pr-6 font-normal">Stage</th>
                <th className="py-2 pr-6 font-normal">Address</th>
                <th className="py-2 font-normal">API</th>
              </tr>
            </thead>
            <tbody>
              {deployments.map(({ stage, url, api }) => (
                <tr key={stage} className="border-b">
                  <td className="py-2 pr-6 font-medium">{stage}</td>
                  <td className="py-2 pr-6">
                    <a href={url}>{new URL(url).host}</a>
                    {new URL(url).host === window.location.host && (
                      <span className="ml-2 text-foreground/75">
                        ← this site
                      </span>
                    )}
                  </td>
                  <td className="py-2">{apiLabel(api)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
        <CardFooter className="text-sm text-foreground/75">
          <p>
            To deploy a stage, see{' '}
            <a href={`${docsUrl}/deploy.md`}>Deploy to AWS or Netlify</a>.
          </p>
        </CardFooter>
      </Card>
    </section>
  );
}
