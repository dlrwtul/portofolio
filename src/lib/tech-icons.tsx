import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiFlutter,
  SiSpringboot,
  SiNestjs,
  SiNodedotjs,
  SiLaravel,
  SiSymfony,
  SiPhp,
  SiDocker,
  SiKubernetes,
  SiJenkins,
  SiBitbucket,
  SiKeycloak,
  SiGooglecolab,
  SiJupyter,
  SiR,
  SiGithub,
  SiTrello,
  SiMongodb,
  SiTypescript,
  SiJavascript,
  SiPostgresql,
  SiGraphql,
} from "@icons-pack/react-simple-icons";
import type { ComponentType } from "react";

type IconComponent = ComponentType<{ size?: number; color?: string; className?: string }>;

const rules: [RegExp, IconComponent][] = [
  [/nest\s*js/i, SiNestjs],
  [/node/i, SiNodedotjs],
  [/spring/i, SiSpringboot],
  [/laravel/i, SiLaravel],
  [/symfony/i, SiSymfony],
  [/\bphp\b/i, SiPhp],
  [/react/i, SiReact],
  [/next\.?js/i, SiNextdotjs],
  [/angular/i, SiAngular],
  [/flutter/i, SiFlutter],
  [/docker/i, SiDocker],
  [/kubernetes/i, SiKubernetes],
  [/jenkins/i, SiJenkins],
  [/bitbucket/i, SiBitbucket],
  [/keycloak/i, SiKeycloak],
  [/colab/i, SiGooglecolab],
  [/jupyter/i, SiJupyter],
  [/^r \(/i, SiR],
  [/\bgithub\b/i, SiGithub],
  [/trello/i, SiTrello],
  [/mongodb/i, SiMongodb],
  [/typescript/i, SiTypescript],
  [/javascript/i, SiJavascript],
  [/postgres/i, SiPostgresql],
  [/graphql/i, SiGraphql],
];

export function getTechIcon(name: string): IconComponent | null {
  for (const [regex, Icon] of rules) {
    if (regex.test(name)) return Icon;
  }
  return null;
}
