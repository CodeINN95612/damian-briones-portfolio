/**
 * The official AWS service icons, one file each in `src/assets/aws/`. They come
 * from the 48px set of the AWS Architecture Icons package (release 07/31/2026) and
 * must stay as they are: no recolouring, cropping or redrawing.
 * https://aws.amazon.com/architecture/icons/
 */
export const awsServices = {
  backup: "AWS Backup",
  cloudfront: "CloudFront",
  cloudwatch: "CloudWatch",
  ec2: "Amazon EC2",
  elb: "Elastic Load Balancing",
  iam: "AWS IAM",
  lambda: "AWS Lambda",
  rds: "Amazon RDS",
  "route-53": "Route 53",
  s3: "Amazon S3",
  sqs: "Amazon SQS",
  vpc: "Amazon VPC",
} as const;

export type AwsService = keyof typeof awsServices;

const files = import.meta.glob<string>("../assets/aws/*.svg", {
  query: "?url",
  import: "default",
  eager: true,
});

export const isAwsService = (name: string): name is AwsService =>
  Object.hasOwn(awsServices, name);

/** The URL of a service icon. */
export function awsIcon(service: AwsService): string {
  const url = files[`../assets/aws/${service}.svg`];
  if (!url) throw new Error(`There is no icon in src/assets/aws/${service}.svg`);
  return url;
}
