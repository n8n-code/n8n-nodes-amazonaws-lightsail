import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Allocate Static Ip",
					"value": "Allocate Static Ip",
					"action": "Allocate Static Ip",
					"description": "Allocates a static IP address.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.AllocateStaticIp"
						}
					}
				},
				{
					"name": "Attach Certificate To Distribution",
					"value": "Attach Certificate To Distribution",
					"action": "Attach Certificate To Distribution",
					"description": "<p>Attaches an SSL/TLS certificate to your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After the certificate is attached, your distribution accepts HTTPS traffic for all of the domains that are associated with the certificate.</p> <p>Use the <code>CreateCertificate</code> action to create a certificate that you can attach to your distribution.</p> <important> <p>Only certificates created in the <code>us-east-1</code> Amazon Web Services Region can be attached to Lightsail distributions. Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution"
						}
					}
				},
				{
					"name": "Attach Disk",
					"value": "Attach Disk",
					"action": "Attach Disk",
					"description": "<p>Attaches a block storage disk to a running or stopped Lightsail instance and exposes it to the instance with the specified disk name.</p> <p>The <code>attach disk</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.AttachDisk"
						}
					}
				},
				{
					"name": "Attach Instances To Load Balancer",
					"value": "Attach Instances To Load Balancer",
					"action": "Attach Instances To Load Balancer",
					"description": "<p>Attaches one or more Lightsail instances to a load balancer.</p> <p>After some time, the instances are attached to the load balancer and the health check status is available.</p> <p>The <code>attach instances to load balancer</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer"
						}
					}
				},
				{
					"name": "Attach Load Balancer TLS Certificate",
					"value": "Attach Load Balancer TLS Certificate",
					"action": "Attach Load Balancer TLS Certificate",
					"description": "<p>Attaches a Transport Layer Security (TLS) certificate to your load balancer. TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>Once you create and validate your certificate, you can attach it to your load balancer. You can also use this API to rotate the certificates on your account. Use the <code>AttachLoadBalancerTlsCertificate</code> action with the non-attached certificate, and it will replace the existing one and become the attached certificate.</p> <p>The <code>AttachLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate"
						}
					}
				},
				{
					"name": "Attach Static Ip",
					"value": "Attach Static Ip",
					"action": "Attach Static Ip",
					"description": "Attaches a static IP address to a specific Amazon Lightsail instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.AttachStaticIp"
						}
					}
				},
				{
					"name": "Close Instance Public Ports",
					"value": "Close Instance Public Ports",
					"action": "Close Instance Public Ports",
					"description": "<p>Closes ports for a specific Amazon Lightsail instance.</p> <p>The <code>CloseInstancePublicPorts</code> action supports tag-based access control via resource tags applied to the resource identified by <code>instanceName</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts"
						}
					}
				},
				{
					"name": "Copy Snapshot",
					"value": "Copy Snapshot",
					"action": "Copy Snapshot",
					"description": "<p>Copies a manual snapshot of an instance or disk as another manual snapshot, or copies an automatic snapshot of an instance or disk as a manual snapshot. This operation can also be used to copy a manual or automatic snapshot of an instance or a disk from one Amazon Web Services Region to another in Amazon Lightsail.</p> <p>When copying a <i>manual snapshot</i>, be sure to define the <code>source region</code>, <code>source snapshot name</code>, and <code>target snapshot name</code> parameters.</p> <p>When copying an <i>automatic snapshot</i>, be sure to define the <code>source region</code>, <code>source resource name</code>, <code>target snapshot name</code>, and either the <code>restore date</code> or the <code>use latest restorable auto snapshot</code> parameters.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CopySnapshot"
						}
					}
				},
				{
					"name": "Create Bucket",
					"value": "Create Bucket",
					"action": "Create Bucket",
					"description": "<p>Creates an Amazon Lightsail bucket.</p> <p>A bucket is a cloud storage resource available in the Lightsail object storage service. Use buckets to store objects such as data and its descriptive metadata. For more information about buckets, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/buckets-in-amazon-lightsail\">Buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateBucket"
						}
					}
				},
				{
					"name": "Create Bucket Access Key",
					"value": "Create Bucket Access Key",
					"action": "Create Bucket Access Key",
					"description": "<p>Creates a new access key for the specified Amazon Lightsail bucket. Access keys consist of an access key ID and corresponding secret access key.</p> <p>Access keys grant full programmatic access to the specified bucket and its objects. You can have a maximum of two access keys per bucket. Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketAccessKeys.html\">GetBucketAccessKeys</a> action to get a list of current access keys for a specific bucket. For more information about access keys, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-bucket-access-keys\">Creating access keys for a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> <important> <p>The <code>secretAccessKey</code> value is returned only in response to the <code>CreateBucketAccessKey</code> action. You can get a secret access key only when you first create an access key; you cannot get the secret access key later. If you lose the secret access key, you must create a new access key.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey"
						}
					}
				},
				{
					"name": "Create Certificate",
					"value": "Create Certificate",
					"action": "Create Certificate",
					"description": "<p>Creates an SSL/TLS certificate for an Amazon Lightsail content delivery network (CDN) distribution and a container service.</p> <p>After the certificate is valid, use the <code>AttachCertificateToDistribution</code> action to use the certificate and its domains with your distribution. Or use the <code>UpdateContainerService</code> action to use the certificate and its domains with your container service.</p> <important> <p>Only certificates created in the <code>us-east-1</code> Amazon Web Services Region can be attached to Lightsail distributions. Lightsail distributions are global resources that can reference an origin in any Amazon Web Services Region, and distribute its content globally. However, all distributions are located in the <code>us-east-1</code> Region.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateCertificate"
						}
					}
				},
				{
					"name": "Create Cloud Formation Stack",
					"value": "Create Cloud Formation Stack",
					"action": "Create Cloud Formation Stack",
					"description": "<p>Creates an AWS CloudFormation stack, which creates a new Amazon EC2 instance from an exported Amazon Lightsail snapshot. This operation results in a CloudFormation stack record that can be used to track the AWS CloudFormation stack created. Use the <code>get cloud formation stack records</code> operation to get a list of the CloudFormation stacks created.</p> <important> <p>Wait until after your new Amazon EC2 instance is created before running the <code>create cloud formation stack</code> operation again with the same export snapshot record.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack"
						}
					}
				},
				{
					"name": "Create Contact Method",
					"value": "Create Contact Method",
					"action": "Create Contact Method",
					"description": "<p>Creates an email or SMS text message contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications\">Notifications in Amazon Lightsail</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateContactMethod"
						}
					}
				},
				{
					"name": "Create Container Service",
					"value": "Create Container Service",
					"action": "Create Container Service",
					"description": "<p>Creates an Amazon Lightsail container service.</p> <p>A Lightsail container service is a compute resource to which you can deploy containers. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-services\">Container services in Amazon Lightsail</a> in the <i>Lightsail Dev Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateContainerService"
						}
					}
				},
				{
					"name": "Create Container Service Deployment",
					"value": "Create Container Service Deployment",
					"action": "Create Container Service Deployment",
					"description": "<p>Creates a deployment for your Amazon Lightsail container service.</p> <p>A deployment specifies the containers that will be launched on the container service and their settings, such as the ports to open, the environment variables to apply, and the launch command to run. It also specifies the container that will serve as the public endpoint of the deployment and its settings, such as the HTTP or HTTPS port to use, and the health check configuration.</p> <p>You can deploy containers to your container service using container images from a public registry such as Amazon ECR Public, or from your local machine. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-container-images\">Creating container images for your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment"
						}
					}
				},
				{
					"name": "Create Container Service Registry Login",
					"value": "Create Container Service Registry Login",
					"action": "Create Container Service Registry Login",
					"description": "<p>Creates a temporary set of log in credentials that you can use to log in to the Docker process on your local machine. After you're logged in, you can use the native Docker commands to push your local container images to the container image registry of your Amazon Lightsail account so that you can use them with your Lightsail container service. The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials.</p> <note> <p>You can only push container images to the container service registry of your Lightsail account. You cannot pull container images or perform any other container image management actions on the container service registry.</p> </note> <p>After you push your container images to the container image registry of your Lightsail account, use the <code>RegisterContainerImage</code> action to register the pushed images to a specific Lightsail container service.</p> <note> <p>This action is not required if you install and use the Lightsail Control (lightsailctl) plugin to push container images to your Lightsail container service. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-pushing-container-images\">Pushing and managing container images on your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin"
						}
					}
				},
				{
					"name": "Create Disk",
					"value": "Create Disk",
					"action": "Create Disk",
					"description": "<p>Creates a block storage disk that can be attached to an Amazon Lightsail instance in the same Availability Zone (e.g., <code>us-east-2a</code>).</p> <p>The <code>create disk</code> operation supports tag-based access control via request tags. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateDisk"
						}
					}
				},
				{
					"name": "Create Disk From Snapshot",
					"value": "Create Disk From Snapshot",
					"action": "Create Disk From Snapshot",
					"description": "<p>Creates a block storage disk from a manual or automatic snapshot of a disk. The resulting disk can be attached to an Amazon Lightsail instance in the same Availability Zone (e.g., <code>us-east-2a</code>).</p> <p>The <code>create disk from snapshot</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>disk snapshot name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot"
						}
					}
				},
				{
					"name": "Create Disk Snapshot",
					"value": "Create Disk Snapshot",
					"action": "Create Disk Snapshot",
					"description": "<p>Creates a snapshot of a block storage disk. You can use snapshots for backups, to make copies of disks, and to save data before shutting down a Lightsail instance.</p> <p>You can take a snapshot of an attached disk that is in use; however, snapshots only capture data that has been written to your disk at the time the snapshot command is issued. This may exclude any data that has been cached by any applications or the operating system. If you can pause any file systems on the disk long enough to take a snapshot, your snapshot should be complete. Nevertheless, if you cannot pause all file writes to the disk, you should unmount the disk from within the Lightsail instance, issue the create disk snapshot command, and then remount the disk to ensure a consistent and complete snapshot. You may remount and use your disk while the snapshot status is pending.</p> <p>You can also use this operation to create a snapshot of an instance's system volume. You might want to do this, for example, to recover data from the system volume of a botched instance or to create a backup of the system volume like you would for a block storage disk. To create a snapshot of a system volume, just define the <code>instance name</code> parameter when issuing the snapshot command, and a snapshot of the defined instance's system volume will be created. After the snapshot is available, you can create a block storage disk from the snapshot and attach it to a running instance to access the data on the disk.</p> <p>The <code>create disk snapshot</code> operation supports tag-based access control via request tags. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot"
						}
					}
				},
				{
					"name": "Create Distribution",
					"value": "Create Distribution",
					"action": "Create Distribution",
					"description": "<p>Creates an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A distribution is a globally distributed network of caching servers that improve the performance of your website or web application hosted on a Lightsail instance. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-content-delivery-network-distributions\">Content delivery networks in Amazon Lightsail</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateDistribution"
						}
					}
				},
				{
					"name": "Create Domain",
					"value": "Create Domain",
					"action": "Create Domain",
					"description": "<p>Creates a domain resource for the specified domain (e.g., example.com).</p> <p>The <code>create domain</code> operation supports tag-based access control via request tags. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateDomain"
						}
					}
				},
				{
					"name": "Create Domain Entry",
					"value": "Create Domain Entry",
					"action": "Create Domain Entry",
					"description": "<p>Creates one of the following domain name system (DNS) records in a domain DNS zone: Address (A), canonical name (CNAME), mail exchanger (MX), name server (NS), start of authority (SOA), service locator (SRV), or text (TXT).</p> <p>The <code>create domain entry</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateDomainEntry"
						}
					}
				},
				{
					"name": "Create GUI Session Access Details",
					"value": "Create GUI Session Access Details",
					"action": "Create GUI Session Access Details",
					"description": "<p>Creates two URLs that are used to access a virtual computer’s graphical user interface (GUI) session. The primary URL initiates a web-based NICE DCV session to the virtual computer's application. The secondary URL initiates a web-based NICE DCV session to the virtual computer's operating session. </p> <p>Use <code>StartGUISession</code> to open the session.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails"
						}
					}
				},
				{
					"name": "Create Instance Snapshot",
					"value": "Create Instance Snapshot",
					"action": "Create Instance Snapshot",
					"description": "<p>Creates a snapshot of a specific virtual private server, or <i>instance</i>. You can use a snapshot to create a new instance that is based on that snapshot.</p> <p>The <code>create instance snapshot</code> operation supports tag-based access control via request tags. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot"
						}
					}
				},
				{
					"name": "Create Instances",
					"value": "Create Instances",
					"action": "Create Instances",
					"description": "<p>Creates one or more Amazon Lightsail instances.</p> <p>The <code>create instances</code> operation supports tag-based access control via request tags. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateInstances"
						}
					}
				},
				{
					"name": "Create Instances From Snapshot",
					"value": "Create Instances From Snapshot",
					"action": "Create Instances From Snapshot",
					"description": "<p>Creates one or more new instances from a manual or automatic snapshot of an instance.</p> <p>The <code>create instances from snapshot</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>instance snapshot name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot"
						}
					}
				},
				{
					"name": "Create Key Pair",
					"value": "Create Key Pair",
					"action": "Create Key Pair",
					"description": "<p>Creates a custom SSH key pair that you can use with an Amazon Lightsail instance.</p> <note> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_DownloadDefaultKeyPair.html\">DownloadDefaultKeyPair</a> action to create a Lightsail default key pair in an Amazon Web Services Region where a default key pair does not currently exist.</p> </note> <p>The <code>create key pair</code> operation supports tag-based access control via request tags. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateKeyPair"
						}
					}
				},
				{
					"name": "Create Load Balancer",
					"value": "Create Load Balancer",
					"action": "Create Load Balancer",
					"description": "<p>Creates a Lightsail load balancer. To learn more about deciding whether to load balance your application, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/configure-lightsail-instances-for-load-balancing\">Configure your Lightsail instances for load balancing</a>. You can create up to 5 load balancers per AWS Region in your account.</p> <p>When you create a load balancer, you can specify a unique name and port settings. To change additional load balancer settings, use the <code>UpdateLoadBalancerAttribute</code> operation.</p> <p>The <code>create load balancer</code> operation supports tag-based access control via request tags. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer"
						}
					}
				},
				{
					"name": "Create Load Balancer TLS Certificate",
					"value": "Create Load Balancer TLS Certificate",
					"action": "Create Load Balancer TLS Certificate",
					"description": "<p>Creates an SSL/TLS certificate for an Amazon Lightsail load balancer.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>The <code>CreateLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate"
						}
					}
				},
				{
					"name": "Create Relational Database",
					"value": "Create Relational Database",
					"action": "Create Relational Database",
					"description": "<p>Creates a new database in Amazon Lightsail.</p> <p>The <code>create relational database</code> operation supports tag-based access control via request tags. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase"
						}
					}
				},
				{
					"name": "Create Relational Database From Snapshot",
					"value": "Create Relational Database From Snapshot",
					"action": "Create Relational Database From Snapshot",
					"description": "<p>Creates a new database from an existing database snapshot in Amazon Lightsail.</p> <p>You can create a new database from a snapshot in if something goes wrong with your original database, or to change it to a different plan, such as a high availability or standard plan.</p> <p>The <code>create relational database from snapshot</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by relationalDatabaseSnapshotName. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot"
						}
					}
				},
				{
					"name": "Create Relational Database Snapshot",
					"value": "Create Relational Database Snapshot",
					"action": "Create Relational Database Snapshot",
					"description": "<p>Creates a snapshot of your database in Amazon Lightsail. You can use snapshots for backups, to make copies of a database, and to save data before deleting a database.</p> <p>The <code>create relational database snapshot</code> operation supports tag-based access control via request tags. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot"
						}
					}
				},
				{
					"name": "Delete Alarm",
					"value": "Delete Alarm",
					"action": "Delete Alarm",
					"description": "<p>Deletes an alarm.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms\">Alarms in Amazon Lightsail</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteAlarm"
						}
					}
				},
				{
					"name": "Delete Auto Snapshot",
					"value": "Delete Auto Snapshot",
					"action": "Delete Auto Snapshot",
					"description": "Deletes an automatic snapshot of an instance or disk. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot"
						}
					}
				},
				{
					"name": "Delete Bucket",
					"value": "Delete Bucket",
					"action": "Delete Bucket",
					"description": "<p>Deletes a Amazon Lightsail bucket.</p> <note> <p>When you delete your bucket, the bucket name is released and can be reused for a new bucket in your account or another Amazon Web Services account.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteBucket"
						}
					}
				},
				{
					"name": "Delete Bucket Access Key",
					"value": "Delete Bucket Access Key",
					"action": "Delete Bucket Access Key",
					"description": "<p>Deletes an access key for the specified Amazon Lightsail bucket.</p> <p>We recommend that you delete an access key if the secret access key is compromised.</p> <p>For more information about access keys, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-creating-bucket-access-keys\">Creating access keys for a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey"
						}
					}
				},
				{
					"name": "Delete Certificate",
					"value": "Delete Certificate",
					"action": "Delete Certificate",
					"description": "<p>Deletes an SSL/TLS certificate for your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>Certificates that are currently attached to a distribution cannot be deleted. Use the <code>DetachCertificateFromDistribution</code> action to detach a certificate from a distribution.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteCertificate"
						}
					}
				},
				{
					"name": "Delete Contact Method",
					"value": "Delete Contact Method",
					"action": "Delete Contact Method",
					"description": "<p>Deletes a contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications\">Notifications in Amazon Lightsail</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteContactMethod"
						}
					}
				},
				{
					"name": "Delete Container Image",
					"value": "Delete Container Image",
					"action": "Delete Container Image",
					"description": "Deletes a container image that is registered to your Amazon Lightsail container service.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteContainerImage"
						}
					}
				},
				{
					"name": "Delete Container Service",
					"value": "Delete Container Service",
					"action": "Delete Container Service",
					"description": "Deletes your Amazon Lightsail container service.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteContainerService"
						}
					}
				},
				{
					"name": "Delete Disk",
					"value": "Delete Disk",
					"action": "Delete Disk",
					"description": "<p>Deletes the specified block storage disk. The disk must be in the <code>available</code> state (not attached to a Lightsail instance).</p> <note> <p>The disk may remain in the <code>deleting</code> state for several minutes.</p> </note> <p>The <code>delete disk</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteDisk"
						}
					}
				},
				{
					"name": "Delete Disk Snapshot",
					"value": "Delete Disk Snapshot",
					"action": "Delete Disk Snapshot",
					"description": "<p>Deletes the specified disk snapshot.</p> <p>When you make periodic snapshots of a disk, the snapshots are incremental, and only the blocks on the device that have changed since your last snapshot are saved in the new snapshot. When you delete a snapshot, only the data not needed for any other snapshot is removed. So regardless of which prior snapshots have been deleted, all active snapshots will have access to all the information needed to restore the disk.</p> <p>The <code>delete disk snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk snapshot name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot"
						}
					}
				},
				{
					"name": "Delete Distribution",
					"value": "Delete Distribution",
					"action": "Delete Distribution",
					"description": "Deletes your Amazon Lightsail content delivery network (CDN) distribution.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteDistribution"
						}
					}
				},
				{
					"name": "Delete Domain",
					"value": "Delete Domain",
					"action": "Delete Domain",
					"description": "<p>Deletes the specified domain recordset and all of its domain records.</p> <p>The <code>delete domain</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteDomain"
						}
					}
				},
				{
					"name": "Delete Domain Entry",
					"value": "Delete Domain Entry",
					"action": "Delete Domain Entry",
					"description": "<p>Deletes a specific domain entry.</p> <p>The <code>delete domain entry</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry"
						}
					}
				},
				{
					"name": "Delete Instance",
					"value": "Delete Instance",
					"action": "Delete Instance",
					"description": "<p>Deletes an Amazon Lightsail instance.</p> <p>The <code>delete instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteInstance"
						}
					}
				},
				{
					"name": "Delete Instance Snapshot",
					"value": "Delete Instance Snapshot",
					"action": "Delete Instance Snapshot",
					"description": "<p>Deletes a specific snapshot of a virtual private server (or <i>instance</i>).</p> <p>The <code>delete instance snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance snapshot name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot"
						}
					}
				},
				{
					"name": "Delete Key Pair",
					"value": "Delete Key Pair",
					"action": "Delete Key Pair",
					"description": "<p>Deletes the specified key pair by removing the public key from Amazon Lightsail.</p> <p>You can delete key pairs that were created using the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_ImportKeyPair.html\">ImportKeyPair</a> and <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateKeyPair.html\">CreateKeyPair</a> actions, as well as the Lightsail default key pair. A new default key pair will not be created unless you launch an instance without specifying a custom key pair, or you call the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_DownloadDefaultKeyPair.html\">DownloadDefaultKeyPair</a> API. </p> <p>The <code>delete key pair</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>key pair name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteKeyPair"
						}
					}
				},
				{
					"name": "Delete Known Host Keys",
					"value": "Delete Known Host Keys",
					"action": "Delete Known Host Keys",
					"description": "<p>Deletes the known host key or certificate used by the Amazon Lightsail browser-based SSH or RDP clients to authenticate an instance. This operation enables the Lightsail browser-based SSH or RDP clients to connect to the instance after a host key mismatch.</p> <important> <p>Perform this operation only if you were expecting the host key or certificate mismatch or if you are familiar with the new host key or certificate on the instance. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-troubleshooting-browser-based-ssh-rdp-client-connection\">Troubleshooting connection issues when using the Amazon Lightsail browser-based SSH or RDP client</a>.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys"
						}
					}
				},
				{
					"name": "Delete Load Balancer",
					"value": "Delete Load Balancer",
					"action": "Delete Load Balancer",
					"description": "<p>Deletes a Lightsail load balancer and all its associated SSL/TLS certificates. Once the load balancer is deleted, you will need to create a new load balancer, create a new certificate, and verify domain ownership again.</p> <p>The <code>delete load balancer</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer"
						}
					}
				},
				{
					"name": "Delete Load Balancer TLS Certificate",
					"value": "Delete Load Balancer TLS Certificate",
					"action": "Delete Load Balancer TLS Certificate",
					"description": "<p>Deletes an SSL/TLS certificate associated with a Lightsail load balancer.</p> <p>The <code>DeleteLoadBalancerTlsCertificate</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate"
						}
					}
				},
				{
					"name": "Delete Relational Database",
					"value": "Delete Relational Database",
					"action": "Delete Relational Database",
					"description": "<p>Deletes a database in Amazon Lightsail.</p> <p>The <code>delete relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase"
						}
					}
				},
				{
					"name": "Delete Relational Database Snapshot",
					"value": "Delete Relational Database Snapshot",
					"action": "Delete Relational Database Snapshot",
					"description": "<p>Deletes a database snapshot in Amazon Lightsail.</p> <p>The <code>delete relational database snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot"
						}
					}
				},
				{
					"name": "Detach Certificate From Distribution",
					"value": "Detach Certificate From Distribution",
					"action": "Detach Certificate From Distribution",
					"description": "<p>Detaches an SSL/TLS certificate from your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After the certificate is detached, your distribution stops accepting traffic for all of the domains that are associated with the certificate.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution"
						}
					}
				},
				{
					"name": "Detach Disk",
					"value": "Detach Disk",
					"action": "Detach Disk",
					"description": "<p>Detaches a stopped block storage disk from a Lightsail instance. Make sure to unmount any file systems on the device within your operating system before stopping the instance and detaching the disk.</p> <p>The <code>detach disk</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DetachDisk"
						}
					}
				},
				{
					"name": "Detach Instances From Load Balancer",
					"value": "Detach Instances From Load Balancer",
					"action": "Detach Instances From Load Balancer",
					"description": "<p>Detaches the specified instances from a Lightsail load balancer.</p> <p>This operation waits until the instances are no longer needed before they are detached from the load balancer.</p> <p>The <code>detach instances from load balancer</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer"
						}
					}
				},
				{
					"name": "Detach Static Ip",
					"value": "Detach Static Ip",
					"action": "Detach Static Ip",
					"description": "Detaches a static IP from the Amazon Lightsail instance to which it is attached.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DetachStaticIp"
						}
					}
				},
				{
					"name": "Disable Add On",
					"value": "Disable Add On",
					"action": "Disable Add On",
					"description": "Disables an add-on for an Amazon Lightsail resource. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DisableAddOn"
						}
					}
				},
				{
					"name": "Download Default Key Pair",
					"value": "Download Default Key Pair",
					"action": "Download Default Key Pair",
					"description": "<p>Downloads the regional Amazon Lightsail default key pair.</p> <p>This action also creates a Lightsail default key pair if a default key pair does not currently exist in the Amazon Web Services Region.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair"
						}
					}
				},
				{
					"name": "Enable Add On",
					"value": "Enable Add On",
					"action": "Enable Add On",
					"description": "Enables or modifies an add-on for an Amazon Lightsail resource. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.EnableAddOn"
						}
					}
				},
				{
					"name": "Export Snapshot",
					"value": "Export Snapshot",
					"action": "Export Snapshot",
					"description": "<p>Exports an Amazon Lightsail instance or block storage disk snapshot to Amazon Elastic Compute Cloud (Amazon EC2). This operation results in an export snapshot record that can be used with the <code>create cloud formation stack</code> operation to create new Amazon EC2 instances.</p> <p>Exported instance snapshots appear in Amazon EC2 as Amazon Machine Images (AMIs), and the instance system disk appears as an Amazon Elastic Block Store (Amazon EBS) volume. Exported disk snapshots appear in Amazon EC2 as Amazon EBS volumes. Snapshots are exported to the same Amazon Web Services Region in Amazon EC2 as the source Lightsail snapshot.</p> <p/> <p>The <code>export snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>source snapshot name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p> <note> <p>Use the <code>get instance snapshots</code> or <code>get disk snapshots</code> operations to get a list of snapshots that you can export to Amazon EC2.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.ExportSnapshot"
						}
					}
				},
				{
					"name": "Get Active Names",
					"value": "Get Active Names",
					"action": "Get Active Names",
					"description": "Returns the names of all active (not deleted) resources.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetActiveNames"
						}
					}
				},
				{
					"name": "Get Alarms",
					"value": "Get Alarms",
					"action": "Get Alarms",
					"description": "<p>Returns information about the configured alarms. Specify an alarm name in your request to return information about a specific alarm, or specify a monitored resource name to return information about all alarms for a specific resource.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms\">Alarms in Amazon Lightsail</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetAlarms"
						}
					}
				},
				{
					"name": "Get Auto Snapshots",
					"value": "Get Auto Snapshots",
					"action": "Get Auto Snapshots",
					"description": "Returns the available automatic snapshots for an instance or disk. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots"
						}
					}
				},
				{
					"name": "Get Blueprints",
					"value": "Get Blueprints",
					"action": "Get Blueprints",
					"description": "<p>Returns the list of available instance images, or <i>blueprints</i>. You can use a blueprint to create a new instance already running a specific operating system, as well as a preinstalled app or development stack. The software each instance is running depends on the blueprint image you choose.</p> <note> <p>Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetBlueprints"
						}
					}
				},
				{
					"name": "Get Bucket Access Keys",
					"value": "Get Bucket Access Keys",
					"action": "Get Bucket Access Keys",
					"description": "<p>Returns the existing access key IDs for the specified Amazon Lightsail bucket.</p> <important> <p>This action does not return the secret access key value of an access key. You can get a secret access key only when you create it from the response of the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateBucketAccessKey.html\">CreateBucketAccessKey</a> action. If you lose the secret access key, you must create a new access key.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys"
						}
					}
				},
				{
					"name": "Get Bucket Bundles",
					"value": "Get Bucket Bundles",
					"action": "Get Bucket Bundles",
					"description": "<p>Returns the bundles that you can apply to a Amazon Lightsail bucket.</p> <p>The bucket bundle specifies the monthly cost, storage quota, and data transfer quota for a bucket.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html\">UpdateBucketBundle</a> action to update the bundle for a bucket.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetBucketBundles"
						}
					}
				},
				{
					"name": "Get Bucket Metric Data",
					"value": "Get Bucket Metric Data",
					"action": "Get Bucket Metric Data",
					"description": "<p>Returns the data points of a specific metric for an Amazon Lightsail bucket.</p> <p>Metrics report the utilization of a bucket. View and collect metric data regularly to monitor the number of objects stored in a bucket (including object versions) and the storage space used by those objects.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetBucketMetricData"
						}
					}
				},
				{
					"name": "Get Buckets",
					"value": "Get Buckets",
					"action": "Get Buckets",
					"description": "<p>Returns information about one or more Amazon Lightsail buckets. The information returned includes the synchronization status of the Amazon Simple Storage Service (Amazon S3) account-level block public access feature for your Lightsail buckets.</p> <p>For more information about buckets, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/buckets-in-amazon-lightsail\">Buckets in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetBuckets"
						}
					}
				},
				{
					"name": "Get Bundles",
					"value": "Get Bundles",
					"action": "Get Bundles",
					"description": "<p>Returns the bundles that you can apply to an Amazon Lightsail instance when you create it.</p> <p>A bundle describes the specifications of an instance, such as the monthly cost, amount of memory, the number of vCPUs, amount of storage space, and monthly network data transfer quota.</p> <note> <p>Bundles are referred to as <i>instance plans</i> in the Lightsail console.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetBundles"
						}
					}
				},
				{
					"name": "Get Certificates",
					"value": "Get Certificates",
					"action": "Get Certificates",
					"description": "<p>Returns information about one or more Amazon Lightsail SSL/TLS certificates.</p> <note> <p>To get a summary of a certificate, ommit <code>includeCertificateDetails</code> from your request. The response will include only the certificate Amazon Resource Name (ARN), certificate name, domain name, and tags.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetCertificates"
						}
					}
				},
				{
					"name": "Get Cloud Formation Stack Records",
					"value": "Get Cloud Formation Stack Records",
					"action": "Get Cloud Formation Stack Records",
					"description": "<p>Returns the CloudFormation stack record created as a result of the <code>create cloud formation stack</code> operation.</p> <p>An AWS CloudFormation stack is used to create a new Amazon EC2 instance from an exported Lightsail snapshot.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords"
						}
					}
				},
				{
					"name": "Get Contact Methods",
					"value": "Get Contact Methods",
					"action": "Get Contact Methods",
					"description": "<p>Returns information about the configured contact methods. Specify a protocol in your request to return information about a specific contact method.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications\">Notifications in Amazon Lightsail</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetContactMethods"
						}
					}
				},
				{
					"name": "Get Container API Metadata",
					"value": "Get Container API Metadata",
					"action": "Get Container API Metadata",
					"description": "Returns information about Amazon Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata"
						}
					}
				},
				{
					"name": "Get Container Images",
					"value": "Get Container Images",
					"action": "Get Container Images",
					"description": "<p>Returns the container images that are registered to your Amazon Lightsail container service.</p> <note> <p>If you created a deployment on your Lightsail container service that uses container images from a public registry like Docker Hub, those images are not returned as part of this action. Those images are not registered to your Lightsail container service.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetContainerImages"
						}
					}
				},
				{
					"name": "Get Container Log",
					"value": "Get Container Log",
					"action": "Get Container Log",
					"description": "<p>Returns the log events of a container of your Amazon Lightsail container service.</p> <p>If your container service has more than one node (i.e., a scale greater than 1), then the log events that are returned for the specified container are merged from all nodes on your container service.</p> <note> <p>Container logs are retained for a certain amount of time. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/lightsail.html\">Amazon Lightsail endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetContainerLog"
						}
					}
				},
				{
					"name": "Get Container Service Deployments",
					"value": "Get Container Service Deployments",
					"action": "Get Container Service Deployments",
					"description": "<p>Returns the deployments for your Amazon Lightsail container service</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p> <p>The deployments are ordered by version in ascending order. The newest version is listed at the top of the response.</p> <note> <p>A set number of deployments are kept before the oldest one is replaced with the newest one. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/lightsail.html\">Amazon Lightsail endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments"
						}
					}
				},
				{
					"name": "Get Container Service Metric Data",
					"value": "Get Container Service Metric Data",
					"action": "Get Container Service Metric Data",
					"description": "<p>Returns the data points of a specific metric of your Amazon Lightsail container service.</p> <p>Metrics report the utilization of your resources. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData"
						}
					}
				},
				{
					"name": "Get Container Service Powers",
					"value": "Get Container Service Powers",
					"action": "Get Container Service Powers",
					"description": "<p>Returns the list of powers that can be specified for your Amazon Lightsail container services.</p> <p>The power specifies the amount of memory, the number of vCPUs, and the base price of the container service.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers"
						}
					}
				},
				{
					"name": "Get Container Services",
					"value": "Get Container Services",
					"action": "Get Container Services",
					"description": "Returns information about one or more of your Amazon Lightsail container services.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetContainerServices"
						}
					}
				},
				{
					"name": "Get Cost Estimate",
					"value": "Get Cost Estimate",
					"action": "Get Cost Estimate",
					"description": "Retrieves information about the cost estimate for a specified resource. A cost estimate will not generate for a resource that has been deleted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetCostEstimate"
						}
					}
				},
				{
					"name": "Get Disk",
					"value": "Get Disk",
					"action": "Get Disk",
					"description": "Returns information about a specific block storage disk.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDisk"
						}
					}
				},
				{
					"name": "Get Disk Snapshot",
					"value": "Get Disk Snapshot",
					"action": "Get Disk Snapshot",
					"description": "Returns information about a specific block storage disk snapshot.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot"
						}
					}
				},
				{
					"name": "Get Disk Snapshots",
					"value": "Get Disk Snapshots",
					"action": "Get Disk Snapshots",
					"description": "Returns information about all block storage disk snapshots in your AWS account and region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots"
						}
					}
				},
				{
					"name": "Get Disks",
					"value": "Get Disks",
					"action": "Get Disks",
					"description": "Returns information about all block storage disks in your AWS account and region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDisks"
						}
					}
				},
				{
					"name": "Get Distribution Bundles",
					"value": "Get Distribution Bundles",
					"action": "Get Distribution Bundles",
					"description": "<p>Returns the bundles that can be applied to your Amazon Lightsail content delivery network (CDN) distributions.</p> <p>A distribution bundle specifies the monthly network transfer quota and monthly cost of your distribution.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDistributionBundles"
						}
					}
				},
				{
					"name": "Get Distribution Latest Cache Reset",
					"value": "Get Distribution Latest Cache Reset",
					"action": "Get Distribution Latest Cache Reset",
					"description": "Returns the timestamp and status of the last cache reset of a specific Amazon Lightsail content delivery network (CDN) distribution.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset"
						}
					}
				},
				{
					"name": "Get Distribution Metric Data",
					"value": "Get Distribution Metric Data",
					"action": "Get Distribution Metric Data",
					"description": "<p>Returns the data points of a specific metric for an Amazon Lightsail content delivery network (CDN) distribution.</p> <p>Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData"
						}
					}
				},
				{
					"name": "Get Distributions",
					"value": "Get Distributions",
					"action": "Get Distributions",
					"description": "Returns information about one or more of your Amazon Lightsail content delivery network (CDN) distributions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDistributions"
						}
					}
				},
				{
					"name": "Get Domain",
					"value": "Get Domain",
					"action": "Get Domain",
					"description": "Returns information about a specific domain recordset.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDomain"
						}
					}
				},
				{
					"name": "Get Domains",
					"value": "Get Domains",
					"action": "Get Domains",
					"description": "Returns a list of all domains in the user's account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetDomains"
						}
					}
				},
				{
					"name": "Get Export Snapshot Records",
					"value": "Get Export Snapshot Records",
					"action": "Get Export Snapshot Records",
					"description": "<p>Returns all export snapshot records created as a result of the <code>export snapshot</code> operation.</p> <p>An export snapshot record can be used to create a new Amazon EC2 instance and its related resources with the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateCloudFormationStack.html\">CreateCloudFormationStack</a> action.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords"
						}
					}
				},
				{
					"name": "Get Instance",
					"value": "Get Instance",
					"action": "Get Instance",
					"description": "Returns information about a specific Amazon Lightsail instance, which is a virtual private server.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetInstance"
						}
					}
				},
				{
					"name": "Get Instance Access Details",
					"value": "Get Instance Access Details",
					"action": "Get Instance Access Details",
					"description": "<p>Returns temporary SSH keys you can use to connect to a specific virtual private server, or <i>instance</i>.</p> <p>The <code>get instance access details</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails"
						}
					}
				},
				{
					"name": "Get Instance Metric Data",
					"value": "Get Instance Metric Data",
					"action": "Get Instance Metric Data",
					"description": "<p>Returns the data points for the specified Amazon Lightsail instance metric, given an instance name.</p> <p>Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData"
						}
					}
				},
				{
					"name": "Get Instance Port States",
					"value": "Get Instance Port States",
					"action": "Get Instance Port States",
					"description": "Returns the firewall port states for a specific Amazon Lightsail instance, the IP addresses allowed to connect to the instance through the ports, and the protocol.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetInstancePortStates"
						}
					}
				},
				{
					"name": "Get Instance Snapshot",
					"value": "Get Instance Snapshot",
					"action": "Get Instance Snapshot",
					"description": "Returns information about a specific instance snapshot.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot"
						}
					}
				},
				{
					"name": "Get Instance Snapshots",
					"value": "Get Instance Snapshots",
					"action": "Get Instance Snapshots",
					"description": "Returns all instance snapshots for the user's account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots"
						}
					}
				},
				{
					"name": "Get Instance State",
					"value": "Get Instance State",
					"action": "Get Instance State",
					"description": "Returns the state of a specific instance. Works on one instance at a time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetInstanceState"
						}
					}
				},
				{
					"name": "Get Instances",
					"value": "Get Instances",
					"action": "Get Instances",
					"description": "Returns information about all Amazon Lightsail virtual private servers, or <i>instances</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetInstances"
						}
					}
				},
				{
					"name": "Get Key Pair",
					"value": "Get Key Pair",
					"action": "Get Key Pair",
					"description": "Returns information about a specific key pair.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetKeyPair"
						}
					}
				},
				{
					"name": "Get Key Pairs",
					"value": "Get Key Pairs",
					"action": "Get Key Pairs",
					"description": "Returns information about all key pairs in the user's account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetKeyPairs"
						}
					}
				},
				{
					"name": "Get Load Balancer",
					"value": "Get Load Balancer",
					"action": "Get Load Balancer",
					"description": "Returns information about the specified Lightsail load balancer.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetLoadBalancer"
						}
					}
				},
				{
					"name": "Get Load Balancer Metric Data",
					"value": "Get Load Balancer Metric Data",
					"action": "Get Load Balancer Metric Data",
					"description": "<p>Returns information about health metrics for your Lightsail load balancer.</p> <p>Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData"
						}
					}
				},
				{
					"name": "Get Load Balancer TLS Certificates",
					"value": "Get Load Balancer TLS Certificates",
					"action": "Get Load Balancer TLS Certificates",
					"description": "<p>Returns information about the TLS certificates that are associated with the specified Lightsail load balancer.</p> <p>TLS is just an updated, more secure version of Secure Socket Layer (SSL).</p> <p>You can have a maximum of 2 certificates associated with a Lightsail load balancer. One is active and the other is inactive.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates"
						}
					}
				},
				{
					"name": "Get Load Balancer TLS Policies",
					"value": "Get Load Balancer TLS Policies",
					"action": "Get Load Balancer TLS Policies",
					"description": "<p>Returns a list of TLS security policies that you can apply to Lightsail load balancers.</p> <p>For more information about load balancer TLS security policies, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy\">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies"
						}
					}
				},
				{
					"name": "Get Load Balancers",
					"value": "Get Load Balancers",
					"action": "Get Load Balancers",
					"description": "Returns information about all load balancers in an account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetLoadBalancers"
						}
					}
				},
				{
					"name": "Get Operation",
					"value": "Get Operation",
					"action": "Get Operation",
					"description": "Returns information about a specific operation. Operations include events such as when you create an instance, allocate a static IP, attach a static IP, and so on.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetOperation"
						}
					}
				},
				{
					"name": "Get Operations",
					"value": "Get Operations",
					"action": "Get Operations",
					"description": "<p>Returns information about all operations.</p> <p>Results are returned from oldest to newest, up to a maximum of 200. Results can be paged by making each subsequent call to <code>GetOperations</code> use the maximum (last) <code>statusChangedAt</code> value from the previous request.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetOperations"
						}
					}
				},
				{
					"name": "Get Operations For Resource",
					"value": "Get Operations For Resource",
					"action": "Get Operations For Resource",
					"description": "Gets operations for a specific resource (e.g., an instance or a static IP).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetOperationsForResource"
						}
					}
				},
				{
					"name": "Get Regions",
					"value": "Get Regions",
					"action": "Get Regions",
					"description": "Returns a list of all valid regions for Amazon Lightsail. Use the <code>include availability zones</code> parameter to also return the Availability Zones in a region.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRegions"
						}
					}
				},
				{
					"name": "Get Relational Database",
					"value": "Get Relational Database",
					"action": "Get Relational Database",
					"description": "Returns information about a specific database in Amazon Lightsail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase"
						}
					}
				},
				{
					"name": "Get Relational Database Blueprints",
					"value": "Get Relational Database Blueprints",
					"action": "Get Relational Database Blueprints",
					"description": "<p>Returns a list of available database blueprints in Amazon Lightsail. A blueprint describes the major engine version of a database.</p> <p>You can use a blueprint ID to create a new database that runs a specific database engine.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints"
						}
					}
				},
				{
					"name": "Get Relational Database Bundles",
					"value": "Get Relational Database Bundles",
					"action": "Get Relational Database Bundles",
					"description": "<p>Returns the list of bundles that are available in Amazon Lightsail. A bundle describes the performance specifications for a database.</p> <p>You can use a bundle ID to create a new database with explicit performance specifications.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles"
						}
					}
				},
				{
					"name": "Get Relational Database Events",
					"value": "Get Relational Database Events",
					"action": "Get Relational Database Events",
					"description": "Returns a list of events for a specific database in Amazon Lightsail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents"
						}
					}
				},
				{
					"name": "Get Relational Database Log Events",
					"value": "Get Relational Database Log Events",
					"action": "Get Relational Database Log Events",
					"description": "Returns a list of log events for a database in Amazon Lightsail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents"
						}
					}
				},
				{
					"name": "Get Relational Database Log Streams",
					"value": "Get Relational Database Log Streams",
					"action": "Get Relational Database Log Streams",
					"description": "Returns a list of available log streams for a specific database in Amazon Lightsail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams"
						}
					}
				},
				{
					"name": "Get Relational Database Master User Password",
					"value": "Get Relational Database Master User Password",
					"action": "Get Relational Database Master User Password",
					"description": "<p>Returns the current, previous, or pending versions of the master user password for a Lightsail database.</p> <p>The <code>GetRelationalDatabaseMasterUserPassword</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword"
						}
					}
				},
				{
					"name": "Get Relational Database Metric Data",
					"value": "Get Relational Database Metric Data",
					"action": "Get Relational Database Metric Data",
					"description": "<p>Returns the data points of the specified metric for a database in Amazon Lightsail.</p> <p>Metrics report the utilization of your resources, and the error counts generated by them. Monitor and collect metric data regularly to maintain the reliability, availability, and performance of your resources.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData"
						}
					}
				},
				{
					"name": "Get Relational Database Parameters",
					"value": "Get Relational Database Parameters",
					"action": "Get Relational Database Parameters",
					"description": "<p>Returns all of the runtime parameters offered by the underlying database software, or engine, for a specific database in Amazon Lightsail.</p> <p>In addition to the parameter names and values, this operation returns other information about each parameter. This information includes whether changes require a reboot, whether the parameter is modifiable, the allowed values, and the data types.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters"
						}
					}
				},
				{
					"name": "Get Relational Database Snapshot",
					"value": "Get Relational Database Snapshot",
					"action": "Get Relational Database Snapshot",
					"description": "Returns information about a specific database snapshot in Amazon Lightsail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot"
						}
					}
				},
				{
					"name": "Get Relational Database Snapshots",
					"value": "Get Relational Database Snapshots",
					"action": "Get Relational Database Snapshots",
					"description": "Returns information about all of your database snapshots in Amazon Lightsail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots"
						}
					}
				},
				{
					"name": "Get Relational Databases",
					"value": "Get Relational Databases",
					"action": "Get Relational Databases",
					"description": "Returns information about all of your databases in Amazon Lightsail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases"
						}
					}
				},
				{
					"name": "Get Static Ip",
					"value": "Get Static Ip",
					"action": "Get Static Ip",
					"description": "Returns information about an Amazon Lightsail static IP.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetStaticIp"
						}
					}
				},
				{
					"name": "Get Static Ips",
					"value": "Get Static Ips",
					"action": "Get Static Ips",
					"description": "Returns information about all static IPs in the user's account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.GetStaticIps"
						}
					}
				},
				{
					"name": "Import Key Pair",
					"value": "Import Key Pair",
					"action": "Import Key Pair",
					"description": "Imports a public SSH key from a specific key pair.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.ImportKeyPair"
						}
					}
				},
				{
					"name": "Is Vpc Peered",
					"value": "Is Vpc Peered",
					"action": "Is Vpc Peered",
					"description": "Returns a Boolean value indicating whether your Lightsail VPC is peered.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.IsVpcPeered"
						}
					}
				},
				{
					"name": "Open Instance Public Ports",
					"value": "Open Instance Public Ports",
					"action": "Open Instance Public Ports",
					"description": "<p>Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol.</p> <p>The <code>OpenInstancePublicPorts</code> action supports tag-based access control via resource tags applied to the resource identified by <code>instanceName</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts"
						}
					}
				},
				{
					"name": "Peer Vpc",
					"value": "Peer Vpc",
					"action": "Peer Vpc",
					"description": "Peers the Lightsail VPC with the user's default VPC.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.PeerVpc"
						}
					}
				},
				{
					"name": "Put Alarm",
					"value": "Put Alarm",
					"action": "Put Alarm",
					"description": "<p>Creates or updates an alarm, and associates it with the specified metric.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms\">Alarms in Amazon Lightsail</a>.</p> <p>When this action creates an alarm, the alarm state is immediately set to <code>INSUFFICIENT_DATA</code>. The alarm is then evaluated and its state is set appropriately. Any actions associated with the new state are then executed.</p> <p>When you update an existing alarm, its state is left unchanged, but the update completely overwrites the previous configuration of the alarm. The alarm is then evaluated with the updated configuration.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.PutAlarm"
						}
					}
				},
				{
					"name": "Put Instance Public Ports",
					"value": "Put Instance Public Ports",
					"action": "Put Instance Public Ports",
					"description": "<p>Opens ports for a specific Amazon Lightsail instance, and specifies the IP addresses allowed to connect to the instance through the ports, and the protocol. This action also closes all currently open ports that are not included in the request. Include all of the ports and the protocols you want to open in your <code>PutInstancePublicPorts</code>request. Or use the <code>OpenInstancePublicPorts</code> action to open ports without closing currently open ports.</p> <p>The <code>PutInstancePublicPorts</code> action supports tag-based access control via resource tags applied to the resource identified by <code>instanceName</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts"
						}
					}
				},
				{
					"name": "Reboot Instance",
					"value": "Reboot Instance",
					"action": "Reboot Instance",
					"description": "<p>Restarts a specific instance.</p> <p>The <code>reboot instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.RebootInstance"
						}
					}
				},
				{
					"name": "Reboot Relational Database",
					"value": "Reboot Relational Database",
					"action": "Reboot Relational Database",
					"description": "<p>Restarts a specific database in Amazon Lightsail.</p> <p>The <code>reboot relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase"
						}
					}
				},
				{
					"name": "Register Container Image",
					"value": "Register Container Image",
					"action": "Register Container Image",
					"description": "<p>Registers a container image to your Amazon Lightsail container service.</p> <note> <p>This action is not required if you install and use the Lightsail Control (lightsailctl) plugin to push container images to your Lightsail container service. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-pushing-container-images\">Pushing and managing container images on your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.RegisterContainerImage"
						}
					}
				},
				{
					"name": "Release Static Ip",
					"value": "Release Static Ip",
					"action": "Release Static Ip",
					"description": "Deletes a specific static IP from your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp"
						}
					}
				},
				{
					"name": "Reset Distribution Cache",
					"value": "Reset Distribution Cache",
					"action": "Reset Distribution Cache",
					"description": "<p>Deletes currently cached content from your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After resetting the cache, the next time a content request is made, your distribution pulls, serves, and caches it from the origin.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.ResetDistributionCache"
						}
					}
				},
				{
					"name": "Send Contact Method Verification",
					"value": "Send Contact Method Verification",
					"action": "Send Contact Method Verification",
					"description": "<p>Sends a verification request to an email contact method to ensure it's owned by the requester. SMS contact methods don't need to be verified.</p> <p>A contact method is used to send you notifications about your Amazon Lightsail resources. You can add one email address and one mobile phone number contact method in each Amazon Web Services Region. However, SMS text messaging is not supported in some Amazon Web Services Regions, and SMS text messages cannot be sent to some countries/regions. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications\">Notifications in Amazon Lightsail</a>.</p> <p>A verification request is sent to the contact method when you initially create it. Use this action to send another verification request if a previous verification request was deleted, or has expired.</p> <important> <p>Notifications are not sent to an email contact method until after it is verified, and confirmed as valid.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification"
						}
					}
				},
				{
					"name": "Set Ip Address Type",
					"value": "Set Ip Address Type",
					"action": "Set Ip Address Type",
					"description": "<p>Sets the IP address type for an Amazon Lightsail resource.</p> <p>Use this action to enable dual-stack for a resource, which enables IPv4 and IPv6 for the specified resource. Alternately, you can use this action to disable dual-stack, and enable IPv4 only.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.SetIpAddressType"
						}
					}
				},
				{
					"name": "Set Resource Access For Bucket",
					"value": "Set Resource Access For Bucket",
					"action": "Set Resource Access For Bucket",
					"description": "<p>Sets the Amazon Lightsail resources that can access the specified Lightsail bucket.</p> <p>Lightsail buckets currently support setting access for Lightsail instances in the same Amazon Web Services Region.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket"
						}
					}
				},
				{
					"name": "Start GUI Session",
					"value": "Start GUI Session",
					"action": "Start GUI Session",
					"description": "Initiates a graphical user interface (GUI) session that’s used to access a virtual computer’s operating system and application. The session will be active for 1 hour. Use this action to resume the session after it expires. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.StartGUISession"
						}
					}
				},
				{
					"name": "Start Instance",
					"value": "Start Instance",
					"action": "Start Instance",
					"description": "<p>Starts a specific Amazon Lightsail instance from a stopped state. To restart an instance, use the <code>reboot instance</code> operation.</p> <note> <p>When you start a stopped instance, Lightsail assigns a new public IP address to the instance. To use the same IP address after stopping and starting an instance, create a static IP address and attach it to the instance. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/lightsail-create-static-ip\">Amazon Lightsail Developer Guide</a>.</p> </note> <p>The <code>start instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.StartInstance"
						}
					}
				},
				{
					"name": "Start Relational Database",
					"value": "Start Relational Database",
					"action": "Start Relational Database",
					"description": "<p>Starts a specific database from a stopped state in Amazon Lightsail. To restart a database, use the <code>reboot relational database</code> operation.</p> <p>The <code>start relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase"
						}
					}
				},
				{
					"name": "Stop GUI Session",
					"value": "Stop GUI Session",
					"action": "Stop GUI Session",
					"description": "Terminates a web-based NICE DCV session that’s used to access a virtual computer’s operating system or application. The session will close and any unsaved data will be lost.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.StopGUISession"
						}
					}
				},
				{
					"name": "Stop Instance",
					"value": "Stop Instance",
					"action": "Stop Instance",
					"description": "<p>Stops a specific Amazon Lightsail instance that is currently running.</p> <note> <p>When you start a stopped instance, Lightsail assigns a new public IP address to the instance. To use the same IP address after stopping and starting an instance, create a static IP address and attach it to the instance. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/lightsail-create-static-ip\">Amazon Lightsail Developer Guide</a>.</p> </note> <p>The <code>stop instance</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>instance name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.StopInstance"
						}
					}
				},
				{
					"name": "Stop Relational Database",
					"value": "Stop Relational Database",
					"action": "Stop Relational Database",
					"description": "<p>Stops a specific database that is currently running in Amazon Lightsail.</p> <p>The <code>stop relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "<p>Adds one or more tags to the specified Amazon Lightsail resource. Each resource can have a maximum of 50 tags. Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags\">Amazon Lightsail Developer Guide</a>.</p> <p>The <code>tag resource</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>resource name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.TagResource"
						}
					}
				},
				{
					"name": "Test Alarm",
					"value": "Test Alarm",
					"action": "Test Alarm",
					"description": "<p>Tests an alarm by displaying a banner on the Amazon Lightsail console. If a notification trigger is configured for the specified alarm, the test also sends a notification to the notification protocol (<code>Email</code> and/or <code>SMS</code>) configured for the alarm.</p> <p>An alarm is used to monitor a single metric for one of your resources. When a metric condition is met, the alarm can notify you by email, SMS text message, and a banner displayed on the Amazon Lightsail console. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-alarms\">Alarms in Amazon Lightsail</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.TestAlarm"
						}
					}
				},
				{
					"name": "Unpeer Vpc",
					"value": "Unpeer Vpc",
					"action": "Unpeer Vpc",
					"description": "Unpeers the Lightsail VPC from the user's default VPC.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UnpeerVpc"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "<p>Deletes the specified set of tag keys and their values from the specified Amazon Lightsail resource.</p> <p>The <code>untag resource</code> operation supports tag-based access control via request tags and resource tags applied to the resource identified by <code>resource name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UntagResource"
						}
					}
				},
				{
					"name": "Update Bucket",
					"value": "Update Bucket",
					"action": "Update Bucket",
					"description": "<p>Updates an existing Amazon Lightsail bucket.</p> <p>Use this action to update the configuration of an existing bucket, such as versioning, public accessibility, and the Amazon Web Services accounts that can access the bucket.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateBucket"
						}
					}
				},
				{
					"name": "Update Bucket Bundle",
					"value": "Update Bucket Bundle",
					"action": "Update Bucket Bundle",
					"description": "<p>Updates the bundle, or storage plan, of an existing Amazon Lightsail bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket. You can update a bucket's bundle only one time within a monthly Amazon Web Services billing cycle. To determine if you can update a bucket's bundle, use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBuckets.html\">GetBuckets</a> action. The <code>ableToUpdateBundle</code> parameter in the response will indicate whether you can currently update a bucket's bundle.</p> <p>Update a bucket's bundle if it's consistently going over its storage space or data transfer quota, or if a bucket's usage is consistently in the lower range of its storage space or data transfer quota. Due to the unpredictable usage fluctuations that a bucket might experience, we strongly recommend that you update a bucket's bundle only as a long-term strategy, instead of as a short-term, monthly cost-cutting measure. Choose a bucket bundle that will provide the bucket with ample storage space and data transfer for a long time to come.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle"
						}
					}
				},
				{
					"name": "Update Container Service",
					"value": "Update Container Service",
					"action": "Update Container Service",
					"description": "Updates the configuration of your Amazon Lightsail container service, such as its power, scale, and public domain names.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateContainerService"
						}
					}
				},
				{
					"name": "Update Distribution",
					"value": "Update Distribution",
					"action": "Update Distribution",
					"description": "<p>Updates an existing Amazon Lightsail content delivery network (CDN) distribution.</p> <p>Use this action to update the configuration of your existing distribution.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateDistribution"
						}
					}
				},
				{
					"name": "Update Distribution Bundle",
					"value": "Update Distribution Bundle",
					"action": "Update Distribution Bundle",
					"description": "<p>Updates the bundle of your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>A distribution bundle specifies the monthly network transfer quota and monthly cost of your distribution.</p> <p>Update your distribution's bundle if your distribution is going over its monthly network transfer quota and is incurring an overage fee.</p> <p>You can update your distribution's bundle only one time within your monthly Amazon Web Services billing cycle. To determine if you can update your distribution's bundle, use the <code>GetDistributions</code> action. The <code>ableToUpdateBundle</code> parameter in the result will indicate whether you can currently update your distribution's bundle.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle"
						}
					}
				},
				{
					"name": "Update Domain Entry",
					"value": "Update Domain Entry",
					"action": "Update Domain Entry",
					"description": "<p>Updates a domain recordset after it is created.</p> <p>The <code>update domain entry</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>domain name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry"
						}
					}
				},
				{
					"name": "Update Instance Metadata Options",
					"value": "Update Instance Metadata Options",
					"action": "Update Instance Metadata Options",
					"description": "Modifies the Amazon Lightsail instance metadata parameters on a running or stopped instance. When you modify the parameters on a running instance, the <code>GetInstance</code> or <code>GetInstances</code> API operation initially responds with a state of <code>pending</code>. After the parameter modifications are successfully applied, the state changes to <code>applied</code> in subsequent <code>GetInstance</code> or <code>GetInstances</code> API calls. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-instance-metadata-service\">Use IMDSv2 with an Amazon Lightsail instance</a> in the <i>Amazon Lightsail Developer Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions"
						}
					}
				},
				{
					"name": "Update Load Balancer Attribute",
					"value": "Update Load Balancer Attribute",
					"action": "Update Load Balancer Attribute",
					"description": "<p>Updates the specified attribute for a load balancer. You can only update one attribute at a time.</p> <p>The <code>update load balancer attribute</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute"
						}
					}
				},
				{
					"name": "Update Relational Database",
					"value": "Update Relational Database",
					"action": "Update Relational Database",
					"description": "<p>Allows the update of one or more attributes of a database in Amazon Lightsail.</p> <p>Updates are applied immediately, or in cases where the updates could result in an outage, are applied during the database's predefined maintenance window.</p> <p>The <code>update relational database</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase"
						}
					}
				},
				{
					"name": "Update Relational Database Parameters",
					"value": "Update Relational Database Parameters",
					"action": "Update Relational Database Parameters",
					"description": "<p>Allows the update of one or more parameters of a database in Amazon Lightsail.</p> <p>Parameter updates don't cause outages; therefore, their application is not subject to the preferred maintenance window. However, there are two ways in which parameter updates are applied: <code>dynamic</code> or <code>pending-reboot</code>. Parameters marked with a <code>dynamic</code> apply type are applied immediately. Parameters marked with a <code>pending-reboot</code> apply type are applied only after the database is rebooted using the <code>reboot relational database</code> operation.</p> <p>The <code>update relational database parameters</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags\">Amazon Lightsail Developer Guide</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.AllocateStaticIp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Allocate Static Ip"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.AllocateStaticIp",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Allocate Static Ip",
					"value": "Lightsail_20161128.AllocateStaticIp"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Allocate Static Ip"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Static Ip Name",
			"name": "staticIpName",
			"type": "string",
			"default": "",
			"description": "The name of the static IP address.",
			"routing": {
				"send": {
					"property": "staticIpName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Allocate Static Ip"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Allocate Static Ip"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Certificate To Distribution"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.AttachCertificateToDistribution",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Attach Certificate To Distribution",
					"value": "Lightsail_20161128.AttachCertificateToDistribution"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Certificate To Distribution"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the distribution that the certificate will be attached to.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Certificate To Distribution"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Certificate Name",
			"name": "certificateName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the certificate to attach to a distribution.</p> <p>Only certificates with a status of <code>ISSUED</code> can be attached to a distribution.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p> <note> <p>This is the name of the certificate resource type and is used only to reference the certificate in other API actions. It can be different than the domain name of the certificate. For example, your certificate name might be <code>WordPress-Blog-Certificate</code> and the domain name of the certificate might be <code>example.com</code>.</p> </note>",
			"routing": {
				"send": {
					"property": "certificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Certificate To Distribution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Certificate To Distribution"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.AttachDisk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Disk"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.AttachDisk",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Attach Disk",
					"value": "Lightsail_20161128.AttachDisk"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Disk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Name",
			"name": "diskName",
			"type": "string",
			"default": "",
			"description": "The unique Lightsail disk name (e.g., <code>my-disk</code>).",
			"routing": {
				"send": {
					"property": "diskName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Disk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the Lightsail instance where you want to utilize the storage disk.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Disk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Path",
			"name": "diskPath",
			"type": "string",
			"default": "",
			"description": "The disk path to expose to the instance (e.g., <code>/dev/xvdf</code>).",
			"routing": {
				"send": {
					"property": "diskPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Disk"
					]
				}
			}
		},
		{
			"displayName": "Auto Mounting",
			"name": "autoMounting",
			"type": "boolean",
			"default": true,
			"description": "<p>A Boolean value used to determine the automatic mounting of a storage volume to a virtual computer. The default value is <code>False</code>.</p> <important> <p>This value only applies to Lightsail for Research resources.</p> </important>",
			"routing": {
				"send": {
					"property": "autoMounting",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Disk"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Disk"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.AttachInstancesToLoadBalancer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Instances To Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.AttachInstancesToLoadBalancer",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Attach Instances To Load Balancer",
					"value": "Lightsail_20161128.AttachInstancesToLoadBalancer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Instances To Load Balancer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The name of the load balancer.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Instances To Load Balancer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Names",
			"name": "instanceNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>An array of strings representing the instance name(s) you want to attach to your load balancer.</p> <p>An instance must be <code>running</code> before you can attach it to your load balancer.</p> <p>There are no additional limits on the number of instances you can attach to your load balancer, aside from the limit of Lightsail instances you can create in your account (20).</p>",
			"routing": {
				"send": {
					"property": "instanceNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Instances To Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Instances To Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.AttachLoadBalancerTlsCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.AttachLoadBalancerTlsCertificate",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Attach Load Balancer TLS Certificate",
					"value": "Lightsail_20161128.AttachLoadBalancerTlsCertificate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The name of the load balancer to which you want to associate the SSL/TLS certificate.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Certificate Name",
			"name": "certificateName",
			"type": "string",
			"default": "",
			"description": "The name of your SSL/TLS certificate.",
			"routing": {
				"send": {
					"property": "certificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.AttachStaticIp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Static Ip"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.AttachStaticIp",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Attach Static Ip",
					"value": "Lightsail_20161128.AttachStaticIp"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Static Ip"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Static Ip Name",
			"name": "staticIpName",
			"type": "string",
			"default": "",
			"description": "The name of the static IP.",
			"routing": {
				"send": {
					"property": "staticIpName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Static Ip"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The instance name to which you want to attach the static IP address.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Static Ip"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Attach Static Ip"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CloseInstancePublicPorts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Close Instance Public Ports"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CloseInstancePublicPorts",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Close Instance Public Ports",
					"value": "Lightsail_20161128.CloseInstancePublicPorts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Close Instance Public Ports"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Port Info",
			"name": "portInfo",
			"type": "json",
			"default": "{\n  \"toPort\": {},\n  \"protocol\": {},\n  \"cidrs\": {},\n  \"ipv6Cidrs\": {},\n  \"cidrListAliases\": {}\n}",
			"description": "An object to describe the ports to close for the specified instance.",
			"routing": {
				"send": {
					"property": "portInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Close Instance Public Ports"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance for which to close ports.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Close Instance Public Ports"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Close Instance Public Ports"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CopySnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CopySnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Copy Snapshot",
					"value": "Lightsail_20161128.CopySnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Source Snapshot Name",
			"name": "sourceSnapshotName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the source manual snapshot to copy.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying a manual snapshot as another manual snapshot.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "sourceSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Source Resource Name",
			"name": "sourceResourceName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the source instance or disk from which the source automatic snapshot was created.</p> <p>Constraint:</p> <ul> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "sourceResourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Restore Date",
			"name": "restoreDate",
			"type": "string",
			"default": "",
			"description": "<p>The date of the source automatic snapshot to copy. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "restoreDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Use Latest Restorable Auto Snapshot",
			"name": "useLatestRestorableAutoSnapshot",
			"type": "boolean",
			"default": true,
			"description": "<p>A Boolean value to indicate whether to use the latest available automatic snapshot of the specified source instance or disk.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when copying an automatic snapshot as a manual snapshot. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-keeping-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "useLatestRestorableAutoSnapshot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Snapshot Name",
			"name": "targetSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the new manual snapshot to be created as a copy.",
			"routing": {
				"send": {
					"property": "targetSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Region",
			"name": "sourceRegion",
			"type": "options",
			"default": "us-east-1",
			"description": "The Amazon Web Services Region where the source manual or automatic snapshot is located.",
			"options": [
				{
					"name": "Us East 1",
					"value": "us-east-1"
				},
				{
					"name": "Us East 2",
					"value": "us-east-2"
				},
				{
					"name": "Us West 1",
					"value": "us-west-1"
				},
				{
					"name": "Us West 2",
					"value": "us-west-2"
				},
				{
					"name": "Eu West 1",
					"value": "eu-west-1"
				},
				{
					"name": "Eu West 2",
					"value": "eu-west-2"
				},
				{
					"name": "Eu West 3",
					"value": "eu-west-3"
				},
				{
					"name": "Eu Central 1",
					"value": "eu-central-1"
				},
				{
					"name": "Ca Central 1",
					"value": "ca-central-1"
				},
				{
					"name": "Ap South 1",
					"value": "ap-south-1"
				},
				{
					"name": "Ap Southeast 1",
					"value": "ap-southeast-1"
				},
				{
					"name": "Ap Southeast 2",
					"value": "ap-southeast-2"
				},
				{
					"name": "Ap Northeast 1",
					"value": "ap-northeast-1"
				},
				{
					"name": "Ap Northeast 2",
					"value": "ap-northeast-2"
				},
				{
					"name": "Eu North 1",
					"value": "eu-north-1"
				}
			],
			"routing": {
				"send": {
					"property": "sourceRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateBucket",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateBucket",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Bucket",
					"value": "Lightsail_20161128.CreateBucket"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "<p>The name for the bucket.</p> <p>For more information about bucket names, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/bucket-naming-rules-in-amazon-lightsail\">Bucket naming rules in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bundle ID",
			"name": "bundleId",
			"type": "string",
			"default": "",
			"description": "<p>The ID of the bundle to use for the bucket.</p> <p>A bucket bundle specifies the monthly cost, storage space, and data transfer quota for a bucket.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html\">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html\">UpdateBucketBundle</a> action to change the bundle after the bucket is created.</p>",
			"routing": {
				"send": {
					"property": "bundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the bucket during creation.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_TagResource.html\">TagResource</a> action to tag the bucket after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket"
					]
				}
			}
		},
		{
			"displayName": "Enable Object Versioning",
			"name": "enableObjectVersioning",
			"type": "boolean",
			"default": true,
			"description": "<p>A Boolean value that indicates whether to enable versioning of objects in the bucket.</p> <p>For more information about versioning, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-managing-bucket-object-versioning\">Enabling and suspending object versioning in a bucket in Amazon Lightsail</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "enableObjectVersioning",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateBucketAccessKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket Access Key"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateBucketAccessKey",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Bucket Access Key",
					"value": "Lightsail_20161128.CreateBucketAccessKey"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket Access Key"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "The name of the bucket that the new access key will belong to, and grant access to.",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket Access Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Bucket Access Key"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Certificate"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateCertificate",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Certificate",
					"value": "Lightsail_20161128.CreateCertificate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Certificate Name",
			"name": "certificateName",
			"type": "string",
			"default": "",
			"description": "The name for the certificate.",
			"routing": {
				"send": {
					"property": "certificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": "The domain name (e.g., <code>example.com</code>) for the certificate.",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Certificate"
					]
				}
			}
		},
		{
			"displayName": "Subject Alternative Names",
			"name": "subjectAlternativeNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>An array of strings that specify the alternate domains (e.g., <code>example2.com</code>) and subdomains (e.g., <code>blog.example.com</code>) for the certificate.</p> <p>You can specify a maximum of nine alternate domains (in addition to the primary domain name).</p> <p>Wildcard domain entries (e.g., <code>*.example.com</code>) are not supported.</p>",
			"routing": {
				"send": {
					"property": "subjectAlternativeNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Certificate"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the certificate during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Stack"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateCloudFormationStack",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Cloud Formation Stack",
					"value": "Lightsail_20161128.CreateCloudFormationStack"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Stack"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instances",
			"name": "instances",
			"type": "json",
			"default": "[\n  {\n    \"instanceType\": {},\n    \"portInfoSource\": {},\n    \"userData\": {},\n    \"availabilityZone\": {}\n  }\n]",
			"description": "An array of parameters that will be used to create the new Amazon EC2 instance. You can only pass one instance entry at a time in this array. You will get an invalid parameter error if you pass more than one instance entry in this array.",
			"routing": {
				"send": {
					"property": "instances",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Stack"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateContactMethod",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Method"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateContactMethod",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Contact Method",
					"value": "Lightsail_20161128.CreateContactMethod"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Method"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Protocol",
			"name": "protocol",
			"type": "options",
			"default": "Email",
			"description": "<p>The protocol of the contact method, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <p>The <code>SMS</code> protocol is supported only in the following Amazon Web Services Regions.</p> <ul> <li> <p>US East (N. Virginia) (<code>us-east-1</code>)</p> </li> <li> <p>US West (Oregon) (<code>us-west-2</code>)</p> </li> <li> <p>Europe (Ireland) (<code>eu-west-1</code>)</p> </li> <li> <p>Asia Pacific (Tokyo) (<code>ap-northeast-1</code>)</p> </li> <li> <p>Asia Pacific (Singapore) (<code>ap-southeast-1</code>)</p> </li> <li> <p>Asia Pacific (Sydney) (<code>ap-southeast-2</code>)</p> </li> </ul> <p>For a list of countries/regions where SMS text messages can be sent, and the latest Amazon Web Services Regions where SMS text messaging is supported, see <a href=\"https://docs.aws.amazon.com/sns/latest/dg/sns-supported-regions-countries.html\">Supported Regions and Countries</a> in the <i>Amazon SNS Developer Guide</i>.</p> <p>For more information about notifications in Amazon Lightsail, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-notifications\">Notifications in Amazon Lightsail</a>.</p>",
			"options": [
				{
					"name": "Email",
					"value": "Email"
				},
				{
					"name": "SMS",
					"value": "SMS"
				}
			],
			"routing": {
				"send": {
					"property": "protocol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Method"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Endpoint",
			"name": "contactEndpoint",
			"type": "string",
			"default": "",
			"description": "<p>The destination of the contact method, such as an email address or a mobile phone number.</p> <p>Use the E.164 format when specifying a mobile phone number. E.164 is a standard for the phone number structure used for international telecommunication. Phone numbers that follow this format can have a maximum of 15 digits, and they are prefixed with the plus character (+) and the country code. For example, a U.S. phone number in E.164 format would be specified as +1XXX5550100. For more information, see <a href=\"https://en.wikipedia.org/wiki/E.164\">E.164</a> on <i>Wikipedia</i>.</p>",
			"routing": {
				"send": {
					"property": "contactEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Method"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Method"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateContainerService",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateContainerService",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Container Service",
					"value": "Lightsail_20161128.CreateContainerService"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "<p>The name for the container service.</p> <p>The name that you specify for your container service will make up part of its default domain. The default domain of a container service is typically <code>https://&lt;ServiceName&gt;.&lt;RandomGUID&gt;.&lt;AWSRegion&gt;.cs.amazonlightsail.com</code>. If the name of your container service is <code>container-service-1</code>, and it's located in the US East (Ohio) Amazon Web Services Region (<code>us-east-2</code>), then the domain for your container service will be like the following example: <code>https://container-service-1.ur4EXAMPLE2uq.us-east-2.cs.amazonlightsail.com</code> </p> <p>The following are the requirements for container service names:</p> <ul> <li> <p>Must be unique within each Amazon Web Services Region in your Lightsail account.</p> </li> <li> <p>Must contain 1 to 63 characters.</p> </li> <li> <p>Must contain only alphanumeric characters and hyphens.</p> </li> <li> <p>A hyphen (-) can separate words but cannot be at the start or end of the name.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Power",
			"name": "power",
			"type": "options",
			"default": "nano",
			"description": "<p>The power specification for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to get a list of power options that you can specify using this parameter, and their base monthly cost.</p>",
			"options": [
				{
					"name": "Nano",
					"value": "nano"
				},
				{
					"name": "Micro",
					"value": "micro"
				},
				{
					"name": "Small",
					"value": "small"
				},
				{
					"name": "Medium",
					"value": "medium"
				},
				{
					"name": "Large",
					"value": "large"
				},
				{
					"name": "Xlarge",
					"value": "xlarge"
				}
			],
			"routing": {
				"send": {
					"property": "power",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scale",
			"name": "scale",
			"type": "number",
			"default": 0,
			"description": "<p>The scale specification for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>",
			"routing": {
				"send": {
					"property": "scale",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the container service during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p> <p>For more information about tags in Lightsail, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-tags\">Amazon Lightsail Developer Guide</a>.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"displayName": "Public Domain Names",
			"name": "publicDomainNames",
			"type": "json",
			"default": "{}",
			"description": "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
			"routing": {
				"send": {
					"property": "publicDomainNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"displayName": "Deployment",
			"name": "deployment",
			"type": "json",
			"default": "{\n  \"publicEndpoint\": {}\n}",
			"description": "<p>An object that describes a deployment for the container service.</p> <p>A deployment specifies the containers that will be launched on the container service and their settings, such as the ports to open, the environment variables to apply, and the launch command to run. It also specifies the container that will serve as the public endpoint of the deployment and its settings, such as the HTTP or HTTPS port to use, and the health check configuration.</p>",
			"routing": {
				"send": {
					"property": "deployment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"displayName": "Private Registry Access",
			"name": "privateRegistryAccess",
			"type": "json",
			"default": "{\n  \"ecrImagePullerRole\": {\n    \"isActive\": {}\n  }\n}",
			"description": "<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access\">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "privateRegistryAccess",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateContainerServiceDeployment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service Deployment"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateContainerServiceDeployment",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Container Service Deployment",
					"value": "Lightsail_20161128.CreateContainerServiceDeployment"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service Deployment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "The name of the container service for which to create the deployment.",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service Deployment"
					]
				}
			}
		},
		{
			"displayName": "Containers",
			"name": "containers",
			"type": "json",
			"default": "{}",
			"description": "An object that describes the settings of the containers that will be launched on the container service.",
			"routing": {
				"send": {
					"property": "containers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service Deployment"
					]
				}
			}
		},
		{
			"displayName": "Public Endpoint",
			"name": "publicEndpoint",
			"type": "json",
			"default": "{\n  \"containerPort\": {},\n  \"healthCheck\": {}\n}",
			"description": "An object that describes the settings of the public endpoint for the container service.",
			"routing": {
				"send": {
					"property": "publicEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service Deployment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service Deployment"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service Registry Login"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateContainerServiceRegistryLogin",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Container Service Registry Login",
					"value": "Lightsail_20161128.CreateContainerServiceRegistryLogin"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service Registry Login"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Container Service Registry Login"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateDisk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateDisk",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Disk",
					"value": "Lightsail_20161128.CreateDisk"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Name",
			"name": "diskName",
			"type": "string",
			"default": "",
			"description": "The unique Lightsail disk name (e.g., <code>my-disk</code>).",
			"routing": {
				"send": {
					"property": "diskName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Availability Zone",
			"name": "availabilityZone",
			"type": "string",
			"default": "",
			"description": "<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Use the same Availability Zone as the Lightsail instance to which you want to attach the disk.</p> <p>Use the <code>get regions</code> operation to list the Availability Zones where Lightsail is currently available.</p>",
			"routing": {
				"send": {
					"property": "availabilityZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Size In Gb",
			"name": "sizeInGb",
			"type": "number",
			"default": 0,
			"description": "The size of the disk in GB (e.g., <code>32</code>).",
			"routing": {
				"send": {
					"property": "sizeInGb",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk"
					]
				}
			}
		},
		{
			"displayName": "Add Ons",
			"name": "addOns",
			"type": "json",
			"default": "[\n  {\n    \"autoSnapshotAddOnRequest\": {},\n    \"stopInstanceOnIdleRequest\": {}\n  }\n]",
			"description": "An array of objects that represent the add-ons to enable for the new disk.",
			"routing": {
				"send": {
					"property": "addOns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateDiskFromSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateDiskFromSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Disk From Snapshot",
					"value": "Lightsail_20161128.CreateDiskFromSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Name",
			"name": "diskName",
			"type": "string",
			"default": "",
			"description": "The unique Lightsail disk name (e.g., <code>my-disk</code>).",
			"routing": {
				"send": {
					"property": "diskName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Disk Snapshot Name",
			"name": "diskSnapshotName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the disk snapshot (e.g., <code>my-snapshot</code>) from which to create the new storage disk.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source disk name</code> parameter. The <code>disk snapshot name</code> and <code>source disk name</code> parameters are mutually exclusive.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "diskSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Availability Zone",
			"name": "availabilityZone",
			"type": "string",
			"default": "",
			"description": "<p>The Availability Zone where you want to create the disk (e.g., <code>us-east-2a</code>). Choose the same Availability Zone as the Lightsail instance where you want to create the disk.</p> <p>Use the GetRegions operation to list the Availability Zones where Lightsail is currently available.</p>",
			"routing": {
				"send": {
					"property": "availabilityZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Size In Gb",
			"name": "sizeInGb",
			"type": "number",
			"default": 0,
			"description": "The size of the disk in GB (e.g., <code>32</code>).",
			"routing": {
				"send": {
					"property": "sizeInGb",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Add Ons",
			"name": "addOns",
			"type": "json",
			"default": "[\n  {\n    \"autoSnapshotAddOnRequest\": {},\n    \"stopInstanceOnIdleRequest\": {}\n  }\n]",
			"description": "An array of objects that represent the add-ons to enable for the new disk.",
			"routing": {
				"send": {
					"property": "addOns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Source Disk Name",
			"name": "sourceDiskName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the source disk from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>disk snapshot name</code> parameter. The <code>source disk name</code> and <code>disk snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "sourceDiskName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Restore Date",
			"name": "restoreDate",
			"type": "string",
			"default": "",
			"description": "<p>The date of the automatic snapshot to use for the new disk. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "restoreDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Use Latest Restorable Auto Snapshot",
			"name": "useLatestRestorableAutoSnapshot",
			"type": "boolean",
			"default": true,
			"description": "<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new disk from an automatic snapshot. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "useLatestRestorableAutoSnapshot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateDiskSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateDiskSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Disk Snapshot",
					"value": "Lightsail_20161128.CreateDiskSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Disk Name",
			"name": "diskName",
			"type": "string",
			"default": "",
			"description": "<p>The unique name of the source disk (e.g., <code>Disk-Virginia-1</code>).</p> <note> <p>This parameter cannot be defined together with the <code>instance name</code> parameter. The <code>disk name</code> and <code>instance name</code> parameters are mutually exclusive.</p> </note>",
			"routing": {
				"send": {
					"property": "diskName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Snapshot Name",
			"name": "diskSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the destination disk snapshot (e.g., <code>my-disk-snapshot</code>) based on the source disk.",
			"routing": {
				"send": {
					"property": "diskSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "<p>The unique name of the source instance (e.g., <code>Amazon_Linux-512MB-Virginia-1</code>). When this is defined, a snapshot of the instance's system volume is created.</p> <note> <p>This parameter cannot be defined together with the <code>disk name</code> parameter. The <code>instance name</code> and <code>disk name</code> parameters are mutually exclusive.</p> </note>",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateDistribution",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateDistribution",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Distribution",
					"value": "Lightsail_20161128.CreateDistribution"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "The name for the distribution.",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Origin",
			"name": "origin",
			"type": "json",
			"default": "{\n  \"regionName\": {},\n  \"protocolPolicy\": {}\n}",
			"description": "<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>",
			"routing": {
				"send": {
					"property": "origin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Default Cache Behavior",
			"name": "defaultCacheBehavior",
			"type": "json",
			"default": "{}",
			"description": "An object that describes the default cache behavior for the distribution.",
			"routing": {
				"send": {
					"property": "defaultCacheBehavior",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"displayName": "Cache Behavior Settings",
			"name": "cacheBehaviorSettings",
			"type": "json",
			"default": "{\n  \"minimumTTL\": {},\n  \"maximumTTL\": {},\n  \"allowedHTTPMethods\": {},\n  \"cachedHTTPMethods\": {},\n  \"forwardedCookies\": {},\n  \"forwardedHeaders\": {},\n  \"forwardedQueryStrings\": {}\n}",
			"description": "An object that describes the cache behavior settings for the distribution.",
			"routing": {
				"send": {
					"property": "cacheBehaviorSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"displayName": "Cache Behaviors",
			"name": "cacheBehaviors",
			"type": "json",
			"default": "[\n  {\n    \"behavior\": {}\n  }\n]",
			"description": "An array of objects that describe the per-path cache behavior for the distribution.",
			"routing": {
				"send": {
					"property": "cacheBehaviors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bundle ID",
			"name": "bundleId",
			"type": "string",
			"default": "",
			"description": "<p>The bundle ID to use for the distribution.</p> <p>A distribution bundle describes the specifications of your distribution, such as the monthly cost and monthly network transfer quota.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>",
			"routing": {
				"send": {
					"property": "bundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"displayName": "Ip Address Type",
			"name": "ipAddressType",
			"type": "options",
			"default": "dualstack",
			"description": "<p>The IP address type for the distribution.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>",
			"options": [
				{
					"name": "Dualstack",
					"value": "dualstack"
				},
				{
					"name": "Ipv 4",
					"value": "ipv4"
				}
			],
			"routing": {
				"send": {
					"property": "ipAddressType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the distribution during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Distribution"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateDomain",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Domain",
					"value": "Lightsail_20161128.CreateDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": "The domain name to manage (e.g., <code>example.com</code>).",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateDomainEntry",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Entry"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateDomainEntry",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Domain Entry",
					"value": "Lightsail_20161128.CreateDomainEntry"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Entry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": "The domain name (e.g., <code>example.com</code>) for which you want to create the domain entry.",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Entry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Entry",
			"name": "domainEntry",
			"type": "json",
			"default": "{\n  \"name\": {},\n  \"target\": {},\n  \"isAlias\": {},\n  \"type\": {},\n  \"options\": {}\n}",
			"description": "An array of key-value pairs containing information about the domain entry request.",
			"routing": {
				"send": {
					"property": "domainEntry",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Entry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Domain Entry"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create GUI Session Access Details"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateGUISessionAccessDetails",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create GUI Session Access Details",
					"value": "Lightsail_20161128.CreateGUISessionAccessDetails"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create GUI Session Access Details"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The resource name.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create GUI Session Access Details"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create GUI Session Access Details"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateInstanceSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateInstanceSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Instance Snapshot",
					"value": "Lightsail_20161128.CreateInstanceSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Snapshot Name",
			"name": "instanceSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name for your new snapshot.",
			"routing": {
				"send": {
					"property": "instanceSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The Lightsail instance on which to base your snapshot.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateInstances",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Instances",
					"value": "Lightsail_20161128.CreateInstances"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Names",
			"name": "instanceNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The names to use for your new Lightsail instances. Separate multiple values using quotation marks and commas, for example: <code>[\"MyFirstInstance\",\"MySecondInstance\"]</code> ",
			"routing": {
				"send": {
					"property": "instanceNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Availability Zone",
			"name": "availabilityZone",
			"type": "string",
			"default": "",
			"description": "The Availability Zone in which to create your instance. Use the following format: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href=\"http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html\">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.",
			"routing": {
				"send": {
					"property": "availabilityZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"displayName": "Custom Image Name",
			"name": "customImageName",
			"type": "string",
			"default": "",
			"description": "<p>(Deprecated) The name for your custom image.</p> <note> <p>In releases prior to June 12, 2017, this parameter was ignored by the API. It is now deprecated.</p> </note>",
			"routing": {
				"send": {
					"property": "customImageName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Blueprint ID",
			"name": "blueprintId",
			"type": "string",
			"default": "",
			"description": "<p>The ID for a virtual private server image (e.g., <code>app_wordpress_4_4</code> or <code>app_lamp_7_0</code>). Use the <code>get blueprints</code> operation to return a list of available images (or <i>blueprints</i>).</p> <note> <p>Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.</p> </note>",
			"routing": {
				"send": {
					"property": "blueprintId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bundle ID",
			"name": "bundleId",
			"type": "string",
			"default": "",
			"description": "The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).",
			"routing": {
				"send": {
					"property": "bundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"displayName": "User Data",
			"name": "userData",
			"type": "string",
			"default": "",
			"description": "<p>A launch script you can create that configures a server with additional user data. For example, you might want to run <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image\">Amazon Lightsail Developer Guide</a>.</p> </note>",
			"routing": {
				"send": {
					"property": "userData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"displayName": "Key Pair Name",
			"name": "keyPairName",
			"type": "string",
			"default": "",
			"description": "The name of your key pair.",
			"routing": {
				"send": {
					"property": "keyPairName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"displayName": "Add Ons",
			"name": "addOns",
			"type": "json",
			"default": "[\n  {\n    \"autoSnapshotAddOnRequest\": {},\n    \"stopInstanceOnIdleRequest\": {}\n  }\n]",
			"description": "An array of objects representing the add-ons to enable for the new instance.",
			"routing": {
				"send": {
					"property": "addOns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"displayName": "Ip Address Type",
			"name": "ipAddressType",
			"type": "options",
			"default": "dualstack",
			"description": "<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>",
			"options": [
				{
					"name": "Dualstack",
					"value": "dualstack"
				},
				{
					"name": "Ipv 4",
					"value": "ipv4"
				}
			],
			"routing": {
				"send": {
					"property": "ipAddressType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateInstancesFromSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateInstancesFromSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Instances From Snapshot",
					"value": "Lightsail_20161128.CreateInstancesFromSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Names",
			"name": "instanceNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The names for your new instances.",
			"routing": {
				"send": {
					"property": "instanceNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Attached Disk Mapping",
			"name": "attachedDiskMapping",
			"type": "json",
			"default": "{}",
			"description": "An object containing information about one or more disk mappings.",
			"routing": {
				"send": {
					"property": "attachedDiskMapping",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Availability Zone",
			"name": "availabilityZone",
			"type": "string",
			"default": "",
			"description": "The Availability Zone where you want to create your instances. Use the following formatting: <code>us-east-2a</code> (case sensitive). You can get a list of Availability Zones by using the <a href=\"http://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetRegions.html\">get regions</a> operation. Be sure to add the <code>include Availability Zones</code> parameter to your request.",
			"routing": {
				"send": {
					"property": "availabilityZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Instance Snapshot Name",
			"name": "instanceSnapshotName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the instance snapshot on which you are basing your new instances. Use the get instance snapshots operation to return information about your existing snapshots.</p> <p>Constraint:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>source instance name</code> parameter. The <code>instance snapshot name</code> and <code>source instance name</code> parameters are mutually exclusive.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "instanceSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bundle ID",
			"name": "bundleId",
			"type": "string",
			"default": "",
			"description": "The bundle of specification information for your virtual private server (or <i>instance</i>), including the pricing plan (e.g., <code>micro_1_0</code>).",
			"routing": {
				"send": {
					"property": "bundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "User Data",
			"name": "userData",
			"type": "string",
			"default": "",
			"description": "<p>You can create a launch script that configures a server with additional user data. For example, <code>apt-get -y update</code>.</p> <note> <p>Depending on the machine image you choose, the command to get software on your instance varies. Amazon Linux and CentOS use <code>yum</code>, Debian and Ubuntu use <code>apt-get</code>, and FreeBSD uses <code>pkg</code>. For a complete list, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/compare-options-choose-lightsail-instance-image\">Amazon Lightsail Developer Guide</a>.</p> </note>",
			"routing": {
				"send": {
					"property": "userData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Key Pair Name",
			"name": "keyPairName",
			"type": "string",
			"default": "",
			"description": "The name for your key pair.",
			"routing": {
				"send": {
					"property": "keyPairName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Add Ons",
			"name": "addOns",
			"type": "json",
			"default": "[\n  {\n    \"autoSnapshotAddOnRequest\": {},\n    \"stopInstanceOnIdleRequest\": {}\n  }\n]",
			"description": "An array of objects representing the add-ons to enable for the new instance.",
			"routing": {
				"send": {
					"property": "addOns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Ip Address Type",
			"name": "ipAddressType",
			"type": "options",
			"default": "dualstack",
			"description": "<p>The IP address type for the instance.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>",
			"options": [
				{
					"name": "Dualstack",
					"value": "dualstack"
				},
				{
					"name": "Ipv 4",
					"value": "ipv4"
				}
			],
			"routing": {
				"send": {
					"property": "ipAddressType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Source Instance Name",
			"name": "sourceInstanceName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the source instance from which the source automatic snapshot was created.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>instance snapshot name</code> parameter. The <code>source instance name</code> and <code>instance snapshot name</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "sourceInstanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Restore Date",
			"name": "restoreDate",
			"type": "string",
			"default": "",
			"description": "<p>The date of the automatic snapshot to use for the new instance. Use the <code>get auto snapshots</code> operation to identify the dates of the available automatic snapshots.</p> <p>Constraints:</p> <ul> <li> <p>Must be specified in <code>YYYY-MM-DD</code> format.</p> </li> <li> <p>This parameter cannot be defined together with the <code>use latest restorable auto snapshot</code> parameter. The <code>restore date</code> and <code>use latest restorable auto snapshot</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "restoreDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Use Latest Restorable Auto Snapshot",
			"name": "useLatestRestorableAutoSnapshot",
			"type": "boolean",
			"default": true,
			"description": "<p>A Boolean value to indicate whether to use the latest available automatic snapshot.</p> <p>Constraints:</p> <ul> <li> <p>This parameter cannot be defined together with the <code>restore date</code> parameter. The <code>use latest restorable auto snapshot</code> and <code>restore date</code> parameters are mutually exclusive.</p> </li> <li> <p>Define this parameter only when creating a new instance from an automatic snapshot. For more information, see the <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots\">Amazon Lightsail Developer Guide</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "useLatestRestorableAutoSnapshot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instances From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateKeyPair",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Key Pair"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateKeyPair",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Key Pair",
					"value": "Lightsail_20161128.CreateKeyPair"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Key Pair"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key Pair Name",
			"name": "keyPairName",
			"type": "string",
			"default": "",
			"description": "The name for your new key pair.",
			"routing": {
				"send": {
					"property": "keyPairName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Key Pair"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Key Pair"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Key Pair"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateLoadBalancer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateLoadBalancer",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Load Balancer",
					"value": "Lightsail_20161128.CreateLoadBalancer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The name of your load balancer.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Port",
			"name": "instancePort",
			"type": "number",
			"default": 0,
			"description": "The instance port where you're creating your load balancer.",
			"routing": {
				"send": {
					"property": "instancePort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Health Check Path",
			"name": "healthCheckPath",
			"type": "string",
			"default": "",
			"description": "<p>The path you provided to perform the load balancer health check. If you didn't specify a health check path, Lightsail uses the root path of your website (e.g., <code>\"/\"</code>).</p> <p>You may want to specify a custom health check path other than the root of your application if your home page loads slowly or has a lot of media or scripting on it.</p>",
			"routing": {
				"send": {
					"property": "healthCheckPath",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Certificate Name",
			"name": "certificateName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the SSL/TLS certificate.</p> <p>If you specify <code>certificateName</code>, then <code>certificateDomainName</code> is required (and vice-versa).</p>",
			"routing": {
				"send": {
					"property": "certificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Certificate Domain Name",
			"name": "certificateDomainName",
			"type": "string",
			"default": "",
			"description": "<p>The domain name with which your certificate is associated (e.g., <code>example.com</code>).</p> <p>If you specify <code>certificateDomainName</code>, then <code>certificateName</code> is required (and vice-versa).</p>",
			"routing": {
				"send": {
					"property": "certificateDomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Certificate Alternative Names",
			"name": "certificateAlternativeNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The optional alternative domains and subdomains to use with your SSL/TLS certificate (e.g., <code>www.example.com</code>, <code>example.com</code>, <code>m.example.com</code>, <code>blog.example.com</code>).",
			"routing": {
				"send": {
					"property": "certificateAlternativeNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Ip Address Type",
			"name": "ipAddressType",
			"type": "options",
			"default": "dualstack",
			"description": "<p>The IP address type for the load balancer.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p> <p>The default value is <code>dualstack</code>.</p>",
			"options": [
				{
					"name": "Dualstack",
					"value": "dualstack"
				},
				{
					"name": "Ipv 4",
					"value": "ipv4"
				}
			],
			"routing": {
				"send": {
					"property": "ipAddressType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "TLS Policy Name",
			"name": "tlsPolicyName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the TLS policy to apply to the load balancer.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html\">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> <p>For more information about load balancer TLS policies, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configure-load-balancer-tls-security-policy\">Configuring TLS security policies on your Amazon Lightsail load balancers</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "tlsPolicyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateLoadBalancerTlsCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateLoadBalancerTlsCertificate",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Load Balancer TLS Certificate",
					"value": "Lightsail_20161128.CreateLoadBalancerTlsCertificate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The load balancer name where you want to create the SSL/TLS certificate.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Certificate Name",
			"name": "certificateName",
			"type": "string",
			"default": "",
			"description": "<p>The SSL/TLS certificate name.</p> <p>You can have up to 10 certificates in your account at one time. Each Lightsail load balancer can have up to 2 certificates associated with it at one time. There is also an overall limit to the number of certificates that can be issue in a 365-day period. For more information, see <a href=\"http://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html\">Limits</a>.</p>",
			"routing": {
				"send": {
					"property": "certificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Certificate Domain Name",
			"name": "certificateDomainName",
			"type": "string",
			"default": "",
			"description": "The domain name (e.g., <code>example.com</code>) for your SSL/TLS certificate.",
			"routing": {
				"send": {
					"property": "certificateDomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "Certificate Alternative Names",
			"name": "certificateAlternativeNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings listing alternative domains and subdomains for your SSL/TLS certificate. Lightsail will de-dupe the names for you. You can have a maximum of 9 alternative names (in addition to the 1 primary domain). We do not support wildcards (e.g., <code>*.example.com</code>).",
			"routing": {
				"send": {
					"property": "certificateAlternativeNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateRelationalDatabase",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Relational Database",
					"value": "Lightsail_20161128.CreateRelationalDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Availability Zone",
			"name": "availabilityZone",
			"type": "string",
			"default": "",
			"description": "<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>",
			"routing": {
				"send": {
					"property": "availabilityZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Blueprint ID",
			"name": "relationalDatabaseBlueprintId",
			"type": "string",
			"default": "",
			"description": "<p>The blueprint ID for your new database. A blueprint describes the major engine version of a database.</p> <p>You can get a list of database blueprints IDs by using the <code>get relational database blueprints</code> operation.</p>",
			"routing": {
				"send": {
					"property": "relationalDatabaseBlueprintId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Bundle ID",
			"name": "relationalDatabaseBundleId",
			"type": "string",
			"default": "",
			"description": "<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p>",
			"routing": {
				"send": {
					"property": "relationalDatabaseBundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Master Database Name",
			"name": "masterDatabaseName",
			"type": "string",
			"default": "",
			"description": "<p>The meaning of this parameter differs according to the database engine you use.</p> <p> <b>MySQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn't specified, no database is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can't be a word reserved by the specified database engine.</p> <p>For more information about reserved words in MySQL, see the Keywords and Reserved Words articles for <a href=\"https://dev.mysql.com/doc/refman/5.6/en/keywords.html\">MySQL 5.6</a>, <a href=\"https://dev.mysql.com/doc/refman/5.7/en/keywords.html\">MySQL 5.7</a>, and <a href=\"https://dev.mysql.com/doc/refman/8.0/en/keywords.html\">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>The name of the database to create when the Lightsail database resource is created. If this parameter isn't specified, a database named <code>postgres</code> is created in the database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 63 letters or numbers.</p> </li> <li> <p>Must begin with a letter. Subsequent characters can be letters, underscores, or digits (0- 9).</p> </li> <li> <p>Can't be a word reserved by the specified database engine.</p> <p>For more information about reserved words in PostgreSQL, see the SQL Key Words articles for <a href=\"https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html\">PostgreSQL 9.6</a>, <a href=\"https://www.postgresql.org/docs/10/sql-keywords-appendix.html\">PostgreSQL 10</a>, <a href=\"https://www.postgresql.org/docs/11/sql-keywords-appendix.html\">PostgreSQL 11</a>, and <a href=\"https://www.postgresql.org/docs/12/sql-keywords-appendix.html\">PostgreSQL 12</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "masterDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Master Username",
			"name": "masterUsername",
			"type": "string",
			"default": "",
			"description": "<p>The name for the master user.</p> <p> <b>MySQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for MySQL.</p> </li> <li> <p>Must be 1 to 16 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href=\"https://dev.mysql.com/doc/refman/5.6/en/keywords.html\">MySQL 5.6</a>, <a href=\"https://dev.mysql.com/doc/refman/5.7/en/keywords.html\">MySQL 5.7</a>, or <a href=\"https://dev.mysql.com/doc/refman/8.0/en/keywords.html\">MySQL 8.0</a>.</p> </li> </ul> <p> <b>PostgreSQL</b> </p> <p>Constraints:</p> <ul> <li> <p>Required for PostgreSQL.</p> </li> <li> <p>Must be 1 to 63 letters or numbers. Can contain underscores.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Can't be a reserved word for the chosen database engine.</p> <p>For more information about reserved words in MySQL 5.6 or 5.7, see the Keywords and Reserved Words articles for <a href=\"https://www.postgresql.org/docs/9.6/sql-keywords-appendix.html\">PostgreSQL 9.6</a>, <a href=\"https://www.postgresql.org/docs/10/sql-keywords-appendix.html\">PostgreSQL 10</a>, <a href=\"https://www.postgresql.org/docs/11/sql-keywords-appendix.html\">PostgreSQL 11</a>, and <a href=\"https://www.postgresql.org/docs/12/sql-keywords-appendix.html\">PostgreSQL 12</a>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "masterUsername",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Master User Password",
			"name": "masterUserPassword",
			"type": "string",
			"default": "",
			"description": "<p>The password for the master user. The password can include any printable ASCII character except \"/\", \"\"\", or \"@\". It cannot contain spaces.</p> <p> <b>MySQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>",
			"routing": {
				"send": {
					"property": "masterUserPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Preferred Backup Window",
			"name": "preferredBackupWindow",
			"type": "string",
			"default": "",
			"description": "<p>The daily time range during which automated backups are created for your new database if automated backups are enabled.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region. For more information about the preferred backup window time blocks for each region, see the <a href=\"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html#USER_WorkingWithAutomatedBackups.BackupWindow\">Working With Backups</a> guide in the Amazon Relational Database Service documentation.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "preferredBackupWindow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Preferred Maintenance Window",
			"name": "preferredMaintenanceWindow",
			"type": "string",
			"default": "",
			"description": "<p>The weekly time range during which system maintenance can occur on your new database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "preferredMaintenanceWindow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Publicly Accessible",
			"name": "publiclyAccessible",
			"type": "boolean",
			"default": true,
			"description": "Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.",
			"routing": {
				"send": {
					"property": "publiclyAccessible",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseFromSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateRelationalDatabaseFromSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Relational Database From Snapshot",
					"value": "Lightsail_20161128.CreateRelationalDatabaseFromSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "<p>The name to use for your new Lightsail database resource.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Availability Zone",
			"name": "availabilityZone",
			"type": "string",
			"default": "",
			"description": "<p>The Availability Zone in which to create your new database. Use the <code>us-east-2a</code> case-sensitive format.</p> <p>You can get a list of Availability Zones by using the <code>get regions</code> operation. Be sure to add the <code>include relational database Availability Zones</code> parameter to your request.</p>",
			"routing": {
				"send": {
					"property": "availabilityZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Publicly Accessible",
			"name": "publiclyAccessible",
			"type": "boolean",
			"default": true,
			"description": "Specifies the accessibility options for your new database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.",
			"routing": {
				"send": {
					"property": "publiclyAccessible",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Relational Database Snapshot Name",
			"name": "relationalDatabaseSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the database snapshot from which to create your new database.",
			"routing": {
				"send": {
					"property": "relationalDatabaseSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Relational Database Bundle ID",
			"name": "relationalDatabaseBundleId",
			"type": "string",
			"default": "",
			"description": "<p>The bundle ID for your new database. A bundle describes the performance specifications for your database.</p> <p>You can get a list of database bundle IDs by using the <code>get relational database bundles</code> operation.</p> <p>When creating a new database from a snapshot, you cannot choose a bundle that is smaller than the bundle of the source database.</p>",
			"routing": {
				"send": {
					"property": "relationalDatabaseBundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Source Relational Database Name",
			"name": "sourceRelationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the source database.",
			"routing": {
				"send": {
					"property": "sourceRelationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Restore Time",
			"name": "restoreTime",
			"type": "string",
			"default": "",
			"description": "<p>The date and time to restore your database from.</p> <p>Constraints:</p> <ul> <li> <p>Must be before the latest restorable time for the database.</p> </li> <li> <p>Cannot be specified if the <code>use latest restorable time</code> parameter is <code>true</code>.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a restore time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the restore time.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "restoreTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Use Latest Restorable Time",
			"name": "useLatestRestorableTime",
			"type": "boolean",
			"default": true,
			"description": "<p>Specifies whether your database is restored from the latest backup time. A value of <code>true</code> restores from the latest backup time. </p> <p>Default: <code>false</code> </p> <p>Constraints: Cannot be specified if the <code>restore time</code> parameter is provided.</p>",
			"routing": {
				"send": {
					"property": "useLatestRestorableTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database From Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.CreateRelationalDatabaseSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.CreateRelationalDatabaseSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Create Relational Database Snapshot",
					"value": "Lightsail_20161128.CreateRelationalDatabaseSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the database on which to base your new snapshot.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Snapshot Name",
			"name": "relationalDatabaseSnapshotName",
			"type": "string",
			"default": "",
			"description": "<p>The name for your new database snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "relationalDatabaseSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "<p>The tag keys and optional values to add to the resource during create.</p> <p>Use the <code>TagResource</code> action to tag a resource after it's created.</p>",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteAlarm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alarm"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteAlarm",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Alarm",
					"value": "Lightsail_20161128.DeleteAlarm"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alarm Name",
			"name": "alarmName",
			"type": "string",
			"default": "",
			"description": "The name of the alarm to delete.",
			"routing": {
				"send": {
					"property": "alarmName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteAutoSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Auto Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteAutoSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Auto Snapshot",
					"value": "Lightsail_20161128.DeleteAutoSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Auto Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the source instance or disk from which to delete the automatic snapshot.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Auto Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Date",
			"name": "date",
			"type": "string",
			"default": "",
			"description": "The date of the automatic snapshot to delete in <code>YYYY-MM-DD</code> format. Use the <code>get auto snapshots</code> operation to get the available automatic snapshots for a resource.",
			"routing": {
				"send": {
					"property": "date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Auto Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Auto Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteBucket",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteBucket",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Bucket",
					"value": "Lightsail_20161128.DeleteBucket"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the bucket to delete.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBuckets.html\">GetBuckets</a> action to get a list of bucket names that you can specify.</p>",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket"
					]
				}
			}
		},
		{
			"displayName": "Force Delete",
			"name": "forceDelete",
			"type": "boolean",
			"default": true,
			"description": "<p>A Boolean value that indicates whether to force delete the bucket.</p> <p>You must force delete the bucket if it has one of the following conditions:</p> <ul> <li> <p>The bucket is the origin of a distribution.</p> </li> <li> <p>The bucket has instances that were granted access to it using the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html\">SetResourceAccessForBucket</a> action.</p> </li> <li> <p>The bucket has objects.</p> </li> <li> <p>The bucket has access keys.</p> </li> </ul> <important> <p>Force deleting a bucket might impact other resources that rely on the bucket, such as instances, distributions, or software that use the issued access keys.</p> </important>",
			"routing": {
				"send": {
					"property": "forceDelete",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteBucketAccessKey",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket Access Key"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteBucketAccessKey",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Bucket Access Key",
					"value": "Lightsail_20161128.DeleteBucketAccessKey"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket Access Key"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "The name of the bucket that the access key belongs to.",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket Access Key"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Key ID",
			"name": "accessKeyId",
			"type": "string",
			"default": "",
			"description": "<p>The ID of the access key to delete.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketAccessKeys.html\">GetBucketAccessKeys</a> action to get a list of access key IDs that you can specify.</p>",
			"routing": {
				"send": {
					"property": "accessKeyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket Access Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Bucket Access Key"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Certificate"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteCertificate",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Certificate",
					"value": "Lightsail_20161128.DeleteCertificate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Certificate Name",
			"name": "certificateName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the certificate to delete.</p> <p>Use the <code>GetCertificates</code> action to get a list of certificate names that you can specify.</p>",
			"routing": {
				"send": {
					"property": "certificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteContactMethod",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Method"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteContactMethod",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Contact Method",
					"value": "Lightsail_20161128.DeleteContactMethod"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Method"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Protocol",
			"name": "protocol",
			"type": "options",
			"default": "Email",
			"description": "<p>The protocol that will be deleted, such as <code>Email</code> or <code>SMS</code> (text messaging).</p> <note> <p>To delete an <code>Email</code> and an <code>SMS</code> contact method if you added both, you must run separate <code>DeleteContactMethod</code> actions to delete each protocol.</p> </note>",
			"options": [
				{
					"name": "Email",
					"value": "Email"
				},
				{
					"name": "SMS",
					"value": "SMS"
				}
			],
			"routing": {
				"send": {
					"property": "protocol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Method"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Method"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteContainerImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteContainerImage",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Container Image",
					"value": "Lightsail_20161128.DeleteContainerImage"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "The name of the container service for which to delete a registered container image.",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Image",
			"name": "image",
			"type": "string",
			"default": "",
			"description": "<p>The name of the container image to delete from the container service.</p> <p>Use the <code>GetContainerImages</code> action to get the name of the container images that are registered to a container service.</p> <note> <p>Container images sourced from your Lightsail container service, that are registered and stored on your service, start with a colon (<code>:</code>). For example, <code>:container-service-1.mystaticwebsite.1</code>. Container images sourced from a public registry like Docker Hub don't start with a colon. For example, <code>nginx:latest</code> or <code>nginx</code>.</p> </note>",
			"routing": {
				"send": {
					"property": "image",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Image"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteContainerService",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Service"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteContainerService",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Container Service",
					"value": "Lightsail_20161128.DeleteContainerService"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Service"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "The name of the container service to delete.",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Service"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Container Service"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteDisk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Disk"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteDisk",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Disk",
					"value": "Lightsail_20161128.DeleteDisk"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Disk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Name",
			"name": "diskName",
			"type": "string",
			"default": "",
			"description": "The unique name of the disk you want to delete (e.g., <code>my-disk</code>).",
			"routing": {
				"send": {
					"property": "diskName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Disk"
					]
				}
			}
		},
		{
			"displayName": "Force Delete Add Ons",
			"name": "forceDeleteAddOns",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value to indicate whether to delete all add-ons for the disk.",
			"routing": {
				"send": {
					"property": "forceDeleteAddOns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Disk"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Disk"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteDiskSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Disk Snapshot",
					"value": "Lightsail_20161128.DeleteDiskSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Disk Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Snapshot Name",
			"name": "diskSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the disk snapshot you want to delete (e.g., <code>my-disk-snapshot</code>).",
			"routing": {
				"send": {
					"property": "diskSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteDistribution",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Distribution"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteDistribution",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Distribution",
					"value": "Lightsail_20161128.DeleteDistribution"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Distribution"
					]
				}
			}
		},
		{
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the distribution to delete.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Distribution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Distribution"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteDomain",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Domain",
					"value": "Lightsail_20161128.DeleteDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": "The specific domain name to delete.",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteDomainEntry",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Entry"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteDomainEntry",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Domain Entry",
					"value": "Lightsail_20161128.DeleteDomainEntry"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Entry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": "The name of the domain entry to delete.",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Entry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Entry",
			"name": "domainEntry",
			"type": "json",
			"default": "{\n  \"name\": {},\n  \"target\": {},\n  \"isAlias\": {},\n  \"type\": {},\n  \"options\": {}\n}",
			"description": "An array of key-value pairs containing information about your domain entries.",
			"routing": {
				"send": {
					"property": "domainEntry",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Entry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Domain Entry"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteInstance",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Instance",
					"value": "Lightsail_20161128.DeleteInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance to delete.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance"
					]
				}
			}
		},
		{
			"displayName": "Force Delete Add Ons",
			"name": "forceDeleteAddOns",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value to indicate whether to delete all add-ons for the instance.",
			"routing": {
				"send": {
					"property": "forceDeleteAddOns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteInstanceSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteInstanceSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Instance Snapshot",
					"value": "Lightsail_20161128.DeleteInstanceSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Snapshot Name",
			"name": "instanceSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the snapshot to delete.",
			"routing": {
				"send": {
					"property": "instanceSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteKeyPair",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key Pair"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteKeyPair",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Key Pair",
					"value": "Lightsail_20161128.DeleteKeyPair"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key Pair"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key Pair Name",
			"name": "keyPairName",
			"type": "string",
			"default": "",
			"description": "The name of the key pair to delete.",
			"routing": {
				"send": {
					"property": "keyPairName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key Pair"
					]
				}
			}
		},
		{
			"displayName": "Expected Fingerprint",
			"name": "expectedFingerprint",
			"type": "string",
			"default": "",
			"description": "<p>The RSA fingerprint of the Lightsail default key pair to delete.</p> <note> <p>The <code>expectedFingerprint</code> parameter is required only when specifying to delete a Lightsail default key pair.</p> </note>",
			"routing": {
				"send": {
					"property": "expectedFingerprint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key Pair"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Key Pair"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteKnownHostKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Known Host Keys"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteKnownHostKeys",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Known Host Keys",
					"value": "Lightsail_20161128.DeleteKnownHostKeys"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Known Host Keys"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance for which you want to reset the host key or certificate.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Known Host Keys"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Known Host Keys"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteLoadBalancer",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Load Balancer",
					"value": "Lightsail_20161128.DeleteLoadBalancer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The name of the load balancer you want to delete.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteLoadBalancerTlsCertificate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteLoadBalancerTlsCertificate",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Load Balancer TLS Certificate",
					"value": "Lightsail_20161128.DeleteLoadBalancerTlsCertificate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The load balancer name.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Certificate Name",
			"name": "certificateName",
			"type": "string",
			"default": "",
			"description": "The SSL/TLS certificate name.",
			"routing": {
				"send": {
					"property": "certificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"type": "boolean",
			"default": true,
			"description": "<p>When <code>true</code>, forces the deletion of an SSL/TLS certificate.</p> <p>There can be two certificates associated with a Lightsail load balancer: the primary and the backup. The <code>force</code> parameter is required when the primary SSL/TLS certificate is in use by an instance attached to the load balancer.</p>",
			"routing": {
				"send": {
					"property": "force",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Load Balancer TLS Certificate"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteRelationalDatabase",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Relational Database",
					"value": "Lightsail_20161128.DeleteRelationalDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the database that you are deleting.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Skip Final Snapshot",
			"name": "skipFinalSnapshot",
			"type": "boolean",
			"default": true,
			"description": "<p>Determines whether a final database snapshot is created before your database is deleted. If <code>true</code> is specified, no database snapshot is created. If <code>false</code> is specified, a database snapshot is created before your database is deleted.</p> <p>You must specify the <code>final relational database snapshot name</code> parameter if the <code>skip final snapshot</code> parameter is <code>false</code>.</p> <p>Default: <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "skipFinalSnapshot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Final Relational Database Snapshot Name",
			"name": "finalRelationalDatabaseSnapshotName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the database snapshot created if <code>skip final snapshot</code> is <code>false</code>, which is the default value for that parameter.</p> <note> <p>Specifying this parameter and also specifying the <code>skip final snapshot</code> parameter to <code>true</code> results in an error.</p> </note> <p>Constraints:</p> <ul> <li> <p>Must contain from 2 to 255 alphanumeric characters, or hyphens.</p> </li> <li> <p>The first and last character must be a letter or number.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "finalRelationalDatabaseSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DeleteRelationalDatabaseSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DeleteRelationalDatabaseSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Delete Relational Database Snapshot",
					"value": "Lightsail_20161128.DeleteRelationalDatabaseSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Snapshot Name",
			"name": "relationalDatabaseSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the database snapshot that you are deleting.",
			"routing": {
				"send": {
					"property": "relationalDatabaseSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Certificate From Distribution"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DetachCertificateFromDistribution",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Detach Certificate From Distribution",
					"value": "Lightsail_20161128.DetachCertificateFromDistribution"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Certificate From Distribution"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the distribution from which to detach the certificate.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Certificate From Distribution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Certificate From Distribution"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DetachDisk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Disk"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DetachDisk",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Detach Disk",
					"value": "Lightsail_20161128.DetachDisk"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Disk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Name",
			"name": "diskName",
			"type": "string",
			"default": "",
			"description": "The unique name of the disk you want to detach from your instance (e.g., <code>my-disk</code>).",
			"routing": {
				"send": {
					"property": "diskName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Disk"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Disk"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DetachInstancesFromLoadBalancer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Instances From Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DetachInstancesFromLoadBalancer",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Detach Instances From Load Balancer",
					"value": "Lightsail_20161128.DetachInstancesFromLoadBalancer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Instances From Load Balancer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The name of the Lightsail load balancer.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Instances From Load Balancer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Names",
			"name": "instanceNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of strings containing the names of the instances you want to detach from the load balancer.",
			"routing": {
				"send": {
					"property": "instanceNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Instances From Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Instances From Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DetachStaticIp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Static Ip"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DetachStaticIp",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Detach Static Ip",
					"value": "Lightsail_20161128.DetachStaticIp"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Static Ip"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Static Ip Name",
			"name": "staticIpName",
			"type": "string",
			"default": "",
			"description": "The name of the static IP to detach from the instance.",
			"routing": {
				"send": {
					"property": "staticIpName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Static Ip"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Detach Static Ip"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DisableAddOn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Add On"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DisableAddOn",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Disable Add On",
					"value": "Lightsail_20161128.DisableAddOn"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Add On"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Add On Type",
			"name": "addOnType",
			"type": "options",
			"default": "AutoSnapshot",
			"description": "The add-on type to disable.",
			"options": [
				{
					"name": "Auto Snapshot",
					"value": "AutoSnapshot"
				},
				{
					"name": "Stop Instance On Idle",
					"value": "StopInstanceOnIdle"
				}
			],
			"routing": {
				"send": {
					"property": "addOnType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Add On"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the source resource for which to disable the add-on.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Add On"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable Add On"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Download Default Key Pair"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.DownloadDefaultKeyPair",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Download Default Key Pair",
					"value": "Lightsail_20161128.DownloadDefaultKeyPair"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Download Default Key Pair"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Download Default Key Pair"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.EnableAddOn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable Add On"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.EnableAddOn",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Enable Add On",
					"value": "Lightsail_20161128.EnableAddOn"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable Add On"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the source resource for which to enable or modify the add-on.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable Add On"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Add On Request",
			"name": "addOnRequest",
			"type": "json",
			"default": "{\n  \"autoSnapshotAddOnRequest\": {},\n  \"stopInstanceOnIdleRequest\": {}\n}",
			"description": "An array of strings representing the add-on to enable or modify.",
			"routing": {
				"send": {
					"property": "addOnRequest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable Add On"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable Add On"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.ExportSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.ExportSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Export Snapshot",
					"value": "Lightsail_20161128.ExportSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Snapshot Name",
			"name": "sourceSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the instance or disk snapshot to be exported to Amazon EC2.",
			"routing": {
				"send": {
					"property": "sourceSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Export Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetActiveNames",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Active Names"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetActiveNames",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Active Names",
					"value": "Lightsail_20161128.GetActiveNames"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Active Names"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetActiveNames</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Active Names"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Active Names"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetAlarms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Alarms"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetAlarms",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Alarms",
					"value": "Lightsail_20161128.GetAlarms"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Alarms"
					]
				}
			}
		},
		{
			"displayName": "Alarm Name",
			"name": "alarmName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the alarm.</p> <p>Specify an alarm name to return information about a specific alarm.</p>",
			"routing": {
				"send": {
					"property": "alarmName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Alarms"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetAlarms</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Alarms"
					]
				}
			}
		},
		{
			"displayName": "Monitored Resource Name",
			"name": "monitoredResourceName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the Lightsail resource being monitored by the alarm.</p> <p>Specify a monitored resource name to return information about all alarms for a specific resource.</p>",
			"routing": {
				"send": {
					"property": "monitoredResourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Alarms"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Alarms"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetAutoSnapshots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Auto Snapshots"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetAutoSnapshots",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Auto Snapshots",
					"value": "Lightsail_20161128.GetAutoSnapshots"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Auto Snapshots"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the source instance or disk from which to get automatic snapshot information.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Auto Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Auto Snapshots"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetBlueprints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetBlueprints",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Blueprints",
					"value": "Lightsail_20161128.GetBlueprints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Include Inactive",
			"name": "includeInactive",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value that indicates whether to include inactive (unavailable) blueprints in the response of your request.",
			"routing": {
				"send": {
					"property": "includeInactive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "App Category",
			"name": "appCategory",
			"type": "options",
			"default": "LfR",
			"description": "<p>Returns a list of blueprints that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research blueprints.</p> </important>",
			"options": [
				{
					"name": "Lf R",
					"value": "LfR"
				}
			],
			"routing": {
				"send": {
					"property": "appCategory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Blueprints"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetBucketAccessKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Access Keys"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetBucketAccessKeys",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Bucket Access Keys",
					"value": "Lightsail_20161128.GetBucketAccessKeys"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Access Keys"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "The name of the bucket for which to return access keys.",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Access Keys"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Access Keys"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetBucketBundles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Bundles"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetBucketBundles",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Bucket Bundles",
					"value": "Lightsail_20161128.GetBucketBundles"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Bundles"
					]
				}
			}
		},
		{
			"displayName": "Include Inactive",
			"name": "includeInactive",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.",
			"routing": {
				"send": {
					"property": "includeInactive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Bundles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Bundles"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetBucketMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetBucketMetricData",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Bucket Metric Data",
					"value": "Lightsail_20161128.GetBucketMetricData"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "The name of the bucket for which to get metric data.",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Name",
			"name": "metricName",
			"type": "options",
			"default": "BucketSizeBytes",
			"description": "<p>The metric for which you want to return information.</p> <p>Valid bucket metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <note> <p>These bucket metrics are reported once per day.</p> </note> <ul> <li> <p> <b> <code>BucketSizeBytes</code> </b> - The amount of data in bytes stored in a bucket. This value is calculated by summing the size of all objects in the bucket (including object versions), including the size of all parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Maximum</code>.</p> <p>Unit: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NumberOfObjects</code> </b> - The total number of objects stored in a bucket. This value is calculated by counting all objects in the bucket (including object versions) and the total number of parts for all incomplete multipart uploads to the bucket.</p> <p>Statistics: The most useful statistic is <code>Average</code>.</p> <p>Unit: The published unit is <code>Count</code>.</p> </li> </ul>",
			"options": [
				{
					"name": "Bucket Size Bytes",
					"value": "BucketSizeBytes"
				},
				{
					"name": "Number Of Objects",
					"value": "NumberOfObjects"
				}
			],
			"routing": {
				"send": {
					"property": "metricName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "The timestamp indicating the earliest data to be returned.",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "The timestamp indicating the latest data to be returned.",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Period",
			"name": "period",
			"type": "number",
			"default": 0,
			"description": "<p>The granularity, in seconds, of the returned data points.</p> <note> <p>Bucket storage metrics are reported once per day. Therefore, you should specify a period of 86400 seconds, which is the number of seconds in a day.</p> </note>",
			"routing": {
				"send": {
					"property": "period",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Statistics",
			"name": "statistics",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - The sum of all values submitted for the matching metric. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "statistics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Unit",
			"name": "unit",
			"type": "options",
			"default": "Seconds",
			"description": "<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>",
			"options": [
				{
					"name": "Seconds",
					"value": "Seconds"
				},
				{
					"name": "Microseconds",
					"value": "Microseconds"
				},
				{
					"name": "Milliseconds",
					"value": "Milliseconds"
				},
				{
					"name": "Bytes",
					"value": "Bytes"
				},
				{
					"name": "Kilobytes",
					"value": "Kilobytes"
				},
				{
					"name": "Megabytes",
					"value": "Megabytes"
				},
				{
					"name": "Gigabytes",
					"value": "Gigabytes"
				},
				{
					"name": "Terabytes",
					"value": "Terabytes"
				},
				{
					"name": "Bits",
					"value": "Bits"
				},
				{
					"name": "Kilobits",
					"value": "Kilobits"
				},
				{
					"name": "Megabits",
					"value": "Megabits"
				},
				{
					"name": "Gigabits",
					"value": "Gigabits"
				},
				{
					"name": "Terabits",
					"value": "Terabits"
				},
				{
					"name": "Percent",
					"value": "Percent"
				},
				{
					"name": "Count",
					"value": "Count"
				},
				{
					"name": "Bytes Second",
					"value": "Bytes/Second"
				},
				{
					"name": "Kilobytes Second",
					"value": "Kilobytes/Second"
				},
				{
					"name": "Megabytes Second",
					"value": "Megabytes/Second"
				},
				{
					"name": "Gigabytes Second",
					"value": "Gigabytes/Second"
				},
				{
					"name": "Terabytes Second",
					"value": "Terabytes/Second"
				},
				{
					"name": "Bits Second",
					"value": "Bits/Second"
				},
				{
					"name": "Kilobits Second",
					"value": "Kilobits/Second"
				},
				{
					"name": "Megabits Second",
					"value": "Megabits/Second"
				},
				{
					"name": "Gigabits Second",
					"value": "Gigabits/Second"
				},
				{
					"name": "Terabits Second",
					"value": "Terabits/Second"
				},
				{
					"name": "Count Second",
					"value": "Count/Second"
				},
				{
					"name": "None",
					"value": "None"
				}
			],
			"routing": {
				"send": {
					"property": "unit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bucket Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetBuckets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetBuckets",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Buckets",
					"value": "Lightsail_20161128.GetBuckets"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the bucket for which to return information.</p> <p>When omitted, the response includes all of your buckets in the Amazon Web Services Region where the request is made.</p>",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBuckets</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "Include Connected Resources",
			"name": "includeConnectedResources",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value that indicates whether to include Lightsail instances that were given access to the bucket using the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_SetResourceAccessForBucket.html\">SetResourceAccessForBucket</a> action.",
			"routing": {
				"send": {
					"property": "includeConnectedResources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetBundles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bundles"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetBundles",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Bundles",
					"value": "Lightsail_20161128.GetBundles"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bundles"
					]
				}
			}
		},
		{
			"displayName": "Include Inactive",
			"name": "includeInactive",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.",
			"routing": {
				"send": {
					"property": "includeInactive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bundles"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bundles"
					]
				}
			}
		},
		{
			"displayName": "App Category",
			"name": "appCategory",
			"type": "options",
			"default": "LfR",
			"description": "<p>Returns a list of bundles that are specific to Lightsail for Research.</p> <important> <p>You must use this parameter to view Lightsail for Research bundles.</p> </important>",
			"options": [
				{
					"name": "Lf R",
					"value": "LfR"
				}
			],
			"routing": {
				"send": {
					"property": "appCategory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bundles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Bundles"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Certificates"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetCertificates",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Certificates",
					"value": "Lightsail_20161128.GetCertificates"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Certificates"
					]
				}
			}
		},
		{
			"displayName": "Certificate Statuses",
			"name": "certificateStatuses",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The status of the certificates for which to return information.</p> <p>For example, specify <code>ISSUED</code> to return only certificates with an <code>ISSUED</code> status.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made, regardless of their current status.</p>",
			"routing": {
				"send": {
					"property": "certificateStatuses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Certificates"
					]
				}
			}
		},
		{
			"displayName": "Include Certificate Details",
			"name": "includeCertificateDetails",
			"type": "boolean",
			"default": true,
			"description": "<p>Indicates whether to include detailed information about the certificates in the response.</p> <p>When omitted, the response includes only the certificate names, Amazon Resource Names (ARNs), domain names, and tags.</p>",
			"routing": {
				"send": {
					"property": "includeCertificateDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Certificates"
					]
				}
			}
		},
		{
			"displayName": "Certificate Name",
			"name": "certificateName",
			"type": "string",
			"default": "",
			"description": "<p>The name for the certificate for which to return information.</p> <p>When omitted, the response includes all of your certificates in the Amazon Web Services Region where the request is made.</p>",
			"routing": {
				"send": {
					"property": "certificateName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cloud Formation Stack Records"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetCloudFormationStackRecords",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Cloud Formation Stack Records",
					"value": "Lightsail_20161128.GetCloudFormationStackRecords"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cloud Formation Stack Records"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetClouFormationStackRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cloud Formation Stack Records"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cloud Formation Stack Records"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetContactMethods",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Contact Methods"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetContactMethods",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Contact Methods",
					"value": "Lightsail_20161128.GetContactMethods"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Contact Methods"
					]
				}
			}
		},
		{
			"displayName": "Protocols",
			"name": "protocols",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The protocols used to send notifications, such as <code>Email</code>, or <code>SMS</code> (text messaging).</p> <p>Specify a protocol in your request to return information about a specific contact method protocol.</p>",
			"routing": {
				"send": {
					"property": "protocols",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Contact Methods"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Contact Methods"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container API Metadata"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetContainerAPIMetadata",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Container API Metadata",
					"value": "Lightsail_20161128.GetContainerAPIMetadata"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container API Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container API Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetContainerImages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Images"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetContainerImages",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Container Images",
					"value": "Lightsail_20161128.GetContainerImages"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Images"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "The name of the container service for which to return registered container images.",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Images"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Images"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetContainerLog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Log"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetContainerLog",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Container Log",
					"value": "Lightsail_20161128.GetContainerLog"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Log"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "The name of the container service for which to get a container log.",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Log"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Container Name",
			"name": "containerName",
			"type": "string",
			"default": "",
			"description": "The name of the container that is either running or previously ran on the container service for which to return a log.",
			"routing": {
				"send": {
					"property": "containerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Log"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "<p>The start of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href=\"https://www.epochconverter.com/\">Epoch converter</a>.</p>",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Log"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "<p>The end of the time interval for which to get log data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href=\"https://www.epochconverter.com/\">Epoch converter</a>.</p>",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Log"
					]
				}
			}
		},
		{
			"displayName": "Filter Pattern",
			"name": "filterPattern",
			"type": "string",
			"default": "",
			"description": "<p>The pattern to use to filter the returned log events to a specific term.</p> <p>The following are a few examples of filter patterns that you can specify:</p> <ul> <li> <p>To return all log events, specify a filter pattern of <code>\"\"</code>.</p> </li> <li> <p>To exclude log events that contain the <code>ERROR</code> term, and return all other log events, specify a filter pattern of <code>\"-ERROR\"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> term, specify a filter pattern of <code>\"ERROR\"</code>.</p> </li> <li> <p>To return log events that contain both the <code>ERROR</code> and <code>Exception</code> terms, specify a filter pattern of <code>\"ERROR Exception\"</code>.</p> </li> <li> <p>To return log events that contain the <code>ERROR</code> <i>or</i> the <code>Exception</code> term, specify a filter pattern of <code>\"?ERROR ?Exception\"</code>.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "filterPattern",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Log"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetContainerLog</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Log"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Log"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Deployments"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetContainerServiceDeployments",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Container Service Deployments",
					"value": "Lightsail_20161128.GetContainerServiceDeployments"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Deployments"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "The name of the container service for which to return deployments.",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Deployments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Deployments"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Metric Data"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetContainerServiceMetricData",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Container Service Metric Data",
					"value": "Lightsail_20161128.GetContainerServiceMetricData"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "The name of the container service for which to get metric data.",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Name",
			"name": "metricName",
			"type": "options",
			"default": "CPUUtilization",
			"description": "<p>The metric for which you want to return information.</p> <p>Valid container service metric names are listed below, along with the most useful statistics to include in your request, and the published unit value.</p> <ul> <li> <p> <code>CPUUtilization</code> - The average percentage of compute units that are currently in use across all nodes of the container service. This metric identifies the processing power required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> <li> <p> <code>MemoryUtilization</code> - The average percentage of available memory that is currently in use across all nodes of the container service. This metric identifies the memory required to run containers on each node of the container service.</p> <p>Statistics: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p>Unit: The published unit is <code>Percent</code>.</p> </li> </ul>",
			"options": [
				{
					"name": "CPU Utilization",
					"value": "CPUUtilization"
				},
				{
					"name": "Memory Utilization",
					"value": "MemoryUtilization"
				}
			],
			"routing": {
				"send": {
					"property": "metricName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "The start time of the time period.",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "The end time of the time period.",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Period",
			"name": "period",
			"type": "number",
			"default": 0,
			"description": "<p>The granularity, in seconds, of the returned data points.</p> <p>All container service metric data is available in 5-minute (300 seconds) granularity.</p>",
			"routing": {
				"send": {
					"property": "period",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Statistics",
			"name": "statistics",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of <code>Sum</code> / <code>SampleCount</code> during the specified period. By comparing this statistic with the <code>Minimum</code> and <code>Maximum</code> values, you can determine the full scope of a metric and how close the average use is to the <code>Minimum</code> and <code>Maximum</code> values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "statistics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Powers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetContainerServicePowers",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Container Service Powers",
					"value": "Lightsail_20161128.GetContainerServicePowers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Powers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Service Powers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetContainerServices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Services"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetContainerServices",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Container Services",
					"value": "Lightsail_20161128.GetContainerServices"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Services"
					]
				}
			}
		},
		{
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the container service for which to return information.</p> <p>When omitted, the response includes all of your container services in the Amazon Web Services Region where the request is made.</p>",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Services"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Container Services"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetCostEstimate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetCostEstimate",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Cost Estimate",
					"value": "Lightsail_20161128.GetCostEstimate"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cost Estimate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The resource name.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cost Estimate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "<p>The cost estimate start time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href=\"https://www.epochconverter.com/\">Epoch converter</a>.</p>",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cost Estimate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "<p>The cost estimate end time.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href=\"https://www.epochconverter.com/\">Epoch converter</a>.</p>",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cost Estimate"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDisk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDisk",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Disk",
					"value": "Lightsail_20161128.GetDisk"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Name",
			"name": "diskName",
			"type": "string",
			"default": "",
			"description": "The name of the disk (e.g., <code>my-disk</code>).",
			"routing": {
				"send": {
					"property": "diskName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDiskSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDiskSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Disk Snapshot",
					"value": "Lightsail_20161128.GetDiskSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Disk Snapshot Name",
			"name": "diskSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the disk snapshot (e.g., <code>my-disk-snapshot</code>).",
			"routing": {
				"send": {
					"property": "diskSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDiskSnapshots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk Snapshots"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDiskSnapshots",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Disk Snapshots",
					"value": "Lightsail_20161128.GetDiskSnapshots"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDiskSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disk Snapshots"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDisks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disks"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDisks",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Disks",
					"value": "Lightsail_20161128.GetDisks"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disks"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDisks</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disks"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Disks"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDistributionBundles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Bundles"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDistributionBundles",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Distribution Bundles",
					"value": "Lightsail_20161128.GetDistributionBundles"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Bundles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Bundles"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Latest Cache Reset"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDistributionLatestCacheReset",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Distribution Latest Cache Reset",
					"value": "Lightsail_20161128.GetDistributionLatestCacheReset"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Latest Cache Reset"
					]
				}
			}
		},
		{
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the distribution for which to return the timestamp of the last cache reset.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p> <p>When omitted, the response includes the latest cache reset timestamp of all your distributions.</p>",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Latest Cache Reset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Latest Cache Reset"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDistributionMetricData",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Distribution Metric Data",
					"value": "Lightsail_20161128.GetDistributionMetricData"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the distribution for which to get metric data.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Name",
			"name": "metricName",
			"type": "options",
			"default": "Requests",
			"description": "<p>The metric for which you want to return information.</p> <p>Valid distribution metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>Requests</code> </b> - The total number of viewer requests received by your Lightsail distribution, for all HTTP methods, and for both HTTP and HTTPS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesDownloaded</code> </b> - The number of bytes downloaded by viewers for GET, HEAD, and OPTIONS requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>BytesUploaded </code> </b> - The number of bytes uploaded to your origin by your Lightsail distribution, using POST and PUT requests.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>None</code>.</p> </li> <li> <p> <b> <code>TotalErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 4xx or 5xx.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>4xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status cod was 4xx. In these cases, the client or client viewer may have made an error. For example, a status code of 404 (Not Found) means that the client requested an object that could not be found.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>5xxErrorRate</code> </b> - The percentage of all viewer requests for which the response's HTTP status code was 5xx. In these cases, the origin server did not satisfy the requests. For example, a status code of 503 (Service Unavailable) means that the origin server is currently unavailable.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> </ul>",
			"options": [
				{
					"name": "Requests",
					"value": "Requests"
				},
				{
					"name": "Bytes Downloaded",
					"value": "BytesDownloaded"
				},
				{
					"name": "Bytes Uploaded",
					"value": "BytesUploaded"
				},
				{
					"name": "Total Error Rate",
					"value": "TotalErrorRate"
				},
				{
					"name": "HTTP 4 Xx Error Rate",
					"value": "Http4xxErrorRate"
				},
				{
					"name": "HTTP 5 Xx Error Rate",
					"value": "Http5xxErrorRate"
				}
			],
			"routing": {
				"send": {
					"property": "metricName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "<p>The start of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, specify <code>1538424000</code> as the start time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href=\"https://www.epochconverter.com/\">Epoch converter</a>.</p>",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "<p>The end of the time interval for which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 9 PM UTC, specify <code>1538427600</code> as the end time.</p> </li> </ul> <p>You can convert a human-friendly time to Unix time format using a converter like <a href=\"https://www.epochconverter.com/\">Epoch converter</a>.</p>",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Period",
			"name": "period",
			"type": "number",
			"default": 0,
			"description": "The granularity, in seconds, for the metric data points that will be returned.",
			"routing": {
				"send": {
					"property": "period",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Unit",
			"name": "unit",
			"type": "options",
			"default": "Seconds",
			"description": "<p>The unit for the metric data request.</p> <p>Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.</p>",
			"options": [
				{
					"name": "Seconds",
					"value": "Seconds"
				},
				{
					"name": "Microseconds",
					"value": "Microseconds"
				},
				{
					"name": "Milliseconds",
					"value": "Milliseconds"
				},
				{
					"name": "Bytes",
					"value": "Bytes"
				},
				{
					"name": "Kilobytes",
					"value": "Kilobytes"
				},
				{
					"name": "Megabytes",
					"value": "Megabytes"
				},
				{
					"name": "Gigabytes",
					"value": "Gigabytes"
				},
				{
					"name": "Terabytes",
					"value": "Terabytes"
				},
				{
					"name": "Bits",
					"value": "Bits"
				},
				{
					"name": "Kilobits",
					"value": "Kilobits"
				},
				{
					"name": "Megabits",
					"value": "Megabits"
				},
				{
					"name": "Gigabits",
					"value": "Gigabits"
				},
				{
					"name": "Terabits",
					"value": "Terabits"
				},
				{
					"name": "Percent",
					"value": "Percent"
				},
				{
					"name": "Count",
					"value": "Count"
				},
				{
					"name": "Bytes Second",
					"value": "Bytes/Second"
				},
				{
					"name": "Kilobytes Second",
					"value": "Kilobytes/Second"
				},
				{
					"name": "Megabytes Second",
					"value": "Megabytes/Second"
				},
				{
					"name": "Gigabytes Second",
					"value": "Gigabytes/Second"
				},
				{
					"name": "Terabytes Second",
					"value": "Terabytes/Second"
				},
				{
					"name": "Bits Second",
					"value": "Bits/Second"
				},
				{
					"name": "Kilobits Second",
					"value": "Kilobits/Second"
				},
				{
					"name": "Megabits Second",
					"value": "Megabits/Second"
				},
				{
					"name": "Gigabits Second",
					"value": "Gigabits/Second"
				},
				{
					"name": "Terabits Second",
					"value": "Terabits/Second"
				},
				{
					"name": "Count Second",
					"value": "Count/Second"
				},
				{
					"name": "None",
					"value": "None"
				}
			],
			"routing": {
				"send": {
					"property": "unit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Statistics",
			"name": "statistics",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "statistics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distribution Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDistributions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distributions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDistributions",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Distributions",
					"value": "Lightsail_20161128.GetDistributions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distributions"
					]
				}
			}
		},
		{
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the distribution for which to return information.</p> <p>When omitted, the response includes all of your distributions in the Amazon Web Services Region where the request is made.</p>",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distributions"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDistributions</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distributions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Distributions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDomain",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Domain",
					"value": "Lightsail_20161128.GetDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": "The domain name for which your want to return information about.",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetDomains",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domains"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetDomains",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Domains",
					"value": "Lightsail_20161128.GetDomains"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domains"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetDomains</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domains"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Domains"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export Snapshot Records"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetExportSnapshotRecords",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Export Snapshot Records",
					"value": "Lightsail_20161128.GetExportSnapshotRecords"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export Snapshot Records"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetExportSnapshotRecords</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export Snapshot Records"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Export Snapshot Records"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetInstance",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Instance",
					"value": "Lightsail_20161128.GetInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetInstanceAccessDetails",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access Details"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetInstanceAccessDetails",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Instance Access Details",
					"value": "Lightsail_20161128.GetInstanceAccessDetails"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access Details"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance to access.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access Details"
					]
				}
			}
		},
		{
			"displayName": "Protocol",
			"name": "protocol",
			"type": "options",
			"default": "ssh",
			"description": "The protocol to use to connect to your instance. Defaults to <code>ssh</code>.",
			"options": [
				{
					"name": "SSH",
					"value": "ssh"
				},
				{
					"name": "Rdp",
					"value": "rdp"
				}
			],
			"routing": {
				"send": {
					"property": "protocol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access Details"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Access Details"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetInstanceMetricData",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Instance Metric Data",
					"value": "Lightsail_20161128.GetInstanceMetricData"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance for which you want to get metrics data.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Name",
			"name": "metricName",
			"type": "options",
			"default": "CPUUtilization",
			"description": "<p>The metric for which you want to return information.</p> <p>Valid instance metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>BurstCapacityPercentage</code> </b> - The percentage of CPU performance available for your instance to burst above its baseline. Your instance continuously accrues and consumes burst capacity. Burst capacity stops accruing when your instance's <code>BurstCapacityPercentage</code> reaches 100%. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity\">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>BurstCapacityTime</code> </b> - The available amount of time for your instance to burst at 100% CPU utilization. Your instance continuously accrues and consumes burst capacity. Burst capacity time stops accruing when your instance's <code>BurstCapacityPercentage</code> metric reaches 100%.</p> <p>Burst capacity time is consumed at the full rate only when your instance operates at 100% CPU utilization. For example, if your instance operates at 50% CPU utilization in the burstable zone for a 5-minute period, then it consumes CPU burst capacity minutes at a 50% rate in that period. Your instance consumed 2 minutes and 30 seconds of CPU burst capacity minutes in the 5-minute period. For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-viewing-instance-burst-capacity\">Viewing instance burst capacity in Amazon Lightsail</a>.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of allocated compute units that are currently in use on the instance. This metric identifies the processing power to run the applications on the instance. Tools in your operating system can show a lower percentage than Lightsail when the instance is not allocated a full processor core.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>NetworkIn</code> </b> - The number of bytes received on all network interfaces by the instance. This metric identifies the volume of incoming network traffic to the instance. The number reported is the number of bytes received during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkOut</code> </b> - The number of bytes sent out on all network interfaces by the instance. This metric identifies the volume of outgoing network traffic from the instance. The number reported is the number of bytes sent during the period. Because this metric is reported in 5-minute intervals, divide the reported number by 300 to find Bytes/second.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed</code> </b> - Reports whether the instance passed or failed both the instance status check and the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_Instance</code> </b> - Reports whether the instance passed or failed the instance status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>StatusCheckFailed_System</code> </b> - Reports whether the instance passed or failed the system status check. This metric can be either 0 (passed) or 1 (failed). This metric data is available in 1-minute (60 seconds) granularity.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>MetadataNoToken</code> </b> - Reports the number of times that the instance metadata service was successfully accessed without a token. This metric determines if there are any processes accessing instance metadata by using Instance Metadata Service Version 1, which doesn't use a token. If all requests use token-backed sessions, such as Instance Metadata Service Version 2, then the value is 0.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>",
			"options": [
				{
					"name": "CPU Utilization",
					"value": "CPUUtilization"
				},
				{
					"name": "Network In",
					"value": "NetworkIn"
				},
				{
					"name": "Network Out",
					"value": "NetworkOut"
				},
				{
					"name": "Status Check Failed",
					"value": "StatusCheckFailed"
				},
				{
					"name": "Status Check Failed Instance",
					"value": "StatusCheckFailed_Instance"
				},
				{
					"name": "Status Check Failed System",
					"value": "StatusCheckFailed_System"
				},
				{
					"name": "Burst Capacity Time",
					"value": "BurstCapacityTime"
				},
				{
					"name": "Burst Capacity Percentage",
					"value": "BurstCapacityPercentage"
				},
				{
					"name": "Metadata No Token",
					"value": "MetadataNoToken"
				}
			],
			"routing": {
				"send": {
					"property": "metricName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Period",
			"name": "period",
			"type": "number",
			"default": 0,
			"description": "<p>The granularity, in seconds, of the returned data points.</p> <p>The <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code> instance metric data is available in 1-minute (60 seconds) granularity. All other instance metric data is available in 5-minute (300 seconds) granularity.</p>",
			"routing": {
				"send": {
					"property": "period",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "The start time of the time period.",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "The end time of the time period.",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Unit",
			"name": "unit",
			"type": "options",
			"default": "Seconds",
			"description": "The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units to specify with each available metric, see the <code>metricName</code> parameter.",
			"options": [
				{
					"name": "Seconds",
					"value": "Seconds"
				},
				{
					"name": "Microseconds",
					"value": "Microseconds"
				},
				{
					"name": "Milliseconds",
					"value": "Milliseconds"
				},
				{
					"name": "Bytes",
					"value": "Bytes"
				},
				{
					"name": "Kilobytes",
					"value": "Kilobytes"
				},
				{
					"name": "Megabytes",
					"value": "Megabytes"
				},
				{
					"name": "Gigabytes",
					"value": "Gigabytes"
				},
				{
					"name": "Terabytes",
					"value": "Terabytes"
				},
				{
					"name": "Bits",
					"value": "Bits"
				},
				{
					"name": "Kilobits",
					"value": "Kilobits"
				},
				{
					"name": "Megabits",
					"value": "Megabits"
				},
				{
					"name": "Gigabits",
					"value": "Gigabits"
				},
				{
					"name": "Terabits",
					"value": "Terabits"
				},
				{
					"name": "Percent",
					"value": "Percent"
				},
				{
					"name": "Count",
					"value": "Count"
				},
				{
					"name": "Bytes Second",
					"value": "Bytes/Second"
				},
				{
					"name": "Kilobytes Second",
					"value": "Kilobytes/Second"
				},
				{
					"name": "Megabytes Second",
					"value": "Megabytes/Second"
				},
				{
					"name": "Gigabytes Second",
					"value": "Gigabytes/Second"
				},
				{
					"name": "Terabytes Second",
					"value": "Terabytes/Second"
				},
				{
					"name": "Bits Second",
					"value": "Bits/Second"
				},
				{
					"name": "Kilobits Second",
					"value": "Kilobits/Second"
				},
				{
					"name": "Megabits Second",
					"value": "Megabits/Second"
				},
				{
					"name": "Gigabits Second",
					"value": "Gigabits/Second"
				},
				{
					"name": "Terabits Second",
					"value": "Terabits/Second"
				},
				{
					"name": "Count Second",
					"value": "Count/Second"
				},
				{
					"name": "None",
					"value": "None"
				}
			],
			"routing": {
				"send": {
					"property": "unit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Statistics",
			"name": "statistics",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "statistics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetInstancePortStates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Port States"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetInstancePortStates",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Instance Port States",
					"value": "Lightsail_20161128.GetInstancePortStates"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Port States"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance for which to return firewall port states.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Port States"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Port States"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetInstanceSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Instance Snapshot",
					"value": "Lightsail_20161128.GetInstanceSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Snapshot Name",
			"name": "instanceSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the snapshot for which you are requesting information.",
			"routing": {
				"send": {
					"property": "instanceSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetInstanceSnapshots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Snapshots"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetInstanceSnapshots",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Instance Snapshots",
					"value": "Lightsail_20161128.GetInstanceSnapshots"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstanceSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance Snapshots"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetInstanceState",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance State"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetInstanceState",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Instance State",
					"value": "Lightsail_20161128.GetInstanceState"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance to get state information about.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance State"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instance State"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instances"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetInstances",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Instances",
					"value": "Lightsail_20161128.GetInstances"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instances"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetInstances</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetKeyPair",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Key Pair"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetKeyPair",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Key Pair",
					"value": "Lightsail_20161128.GetKeyPair"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Key Pair"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key Pair Name",
			"name": "keyPairName",
			"type": "string",
			"default": "",
			"description": "The name of the key pair for which you are requesting information.",
			"routing": {
				"send": {
					"property": "keyPairName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Key Pair"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Key Pair"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetKeyPairs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Key Pairs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetKeyPairs",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Key Pairs",
					"value": "Lightsail_20161128.GetKeyPairs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Key Pairs"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetKeyPairs</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Key Pairs"
					]
				}
			}
		},
		{
			"displayName": "Include Default Key Pair",
			"name": "includeDefaultKeyPair",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value that indicates whether to include the default key pair in the response of your request.",
			"routing": {
				"send": {
					"property": "includeDefaultKeyPair",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Key Pairs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Key Pairs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetLoadBalancer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetLoadBalancer",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Load Balancer",
					"value": "Lightsail_20161128.GetLoadBalancer"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The name of the load balancer.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetLoadBalancerMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetLoadBalancerMetricData",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Load Balancer Metric Data",
					"value": "Lightsail_20161128.GetLoadBalancerMetricData"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The name of the load balancer.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Name",
			"name": "metricName",
			"type": "options",
			"default": "ClientTLSNegotiationErrorCount",
			"description": "<p>The metric for which you want to return information.</p> <p>Valid load balancer metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value.</p> <ul> <li> <p> <b> <code>ClientTLSNegotiationErrorCount</code> </b> - The number of TLS connections initiated by the client that did not establish a session with the load balancer due to a TLS error generated by the load balancer. Possible causes include a mismatch of ciphers or protocols.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HealthyHostCount</code> </b> - The number of target instances that are considered healthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_2XX_Count</code> </b> - The number of HTTP 2XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_3XX_Count</code> </b> - The number of HTTP 3XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_4XX_Count</code> </b> - The number of HTTP 4XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_Instance_5XX_Count</code> </b> - The number of HTTP 5XX response codes generated by the target instances. This does not include any response codes generated by the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_4XX_Count</code> </b> - The number of HTTP 4XX client error codes that originated from the load balancer. Client errors are generated when requests are malformed or incomplete. These requests were not received by the target instance. This count does not include response codes generated by the target instances.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>HTTPCode_LB_5XX_Count</code> </b> - The number of HTTP 5XX server error codes that originated from the load balancer. This does not include any response codes generated by the target instance. This metric is reported if there are no healthy instances attached to the load balancer, or if the request rate exceeds the capacity of the instances (spillover) or the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>InstanceResponseTime</code> </b> - The time elapsed, in seconds, after the request leaves the load balancer until a response from the target instance is received.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Seconds</code>.</p> </li> <li> <p> <b> <code>RejectedConnectionCount</code> </b> - The number of connections that were rejected because the load balancer had reached its maximum number of connections.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>RequestCount</code> </b> - The number of requests processed over IPv4. This count includes only the requests with a response generated by a target instance of the load balancer.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>. Note that <code>Minimum</code>, <code>Maximum</code>, and <code>Average</code> all return <code>1</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>UnhealthyHostCount</code> </b> - The number of target instances that are considered unhealthy.</p> <p> <code>Statistics</code>: The most useful statistic are <code>Average</code>, <code>Minimum</code>, and <code>Maximum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> </ul>",
			"options": [
				{
					"name": "Client TLS Negotiation Error Count",
					"value": "ClientTLSNegotiationErrorCount"
				},
				{
					"name": "Healthy Host Count",
					"value": "HealthyHostCount"
				},
				{
					"name": "Unhealthy Host Count",
					"value": "UnhealthyHostCount"
				},
				{
					"name": "HTTP Code LB 4 XX Count",
					"value": "HTTPCode_LB_4XX_Count"
				},
				{
					"name": "HTTP Code LB 5 XX Count",
					"value": "HTTPCode_LB_5XX_Count"
				},
				{
					"name": "HTTP Code Instance 2 XX Count",
					"value": "HTTPCode_Instance_2XX_Count"
				},
				{
					"name": "HTTP Code Instance 3 XX Count",
					"value": "HTTPCode_Instance_3XX_Count"
				},
				{
					"name": "HTTP Code Instance 4 XX Count",
					"value": "HTTPCode_Instance_4XX_Count"
				},
				{
					"name": "HTTP Code Instance 5 XX Count",
					"value": "HTTPCode_Instance_5XX_Count"
				},
				{
					"name": "Instance Response Time",
					"value": "InstanceResponseTime"
				},
				{
					"name": "Rejected Connection Count",
					"value": "RejectedConnectionCount"
				},
				{
					"name": "Request Count",
					"value": "RequestCount"
				}
			],
			"routing": {
				"send": {
					"property": "metricName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Period",
			"name": "period",
			"type": "number",
			"default": 0,
			"description": "The granularity, in seconds, of the returned data points.",
			"routing": {
				"send": {
					"property": "period",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "The start time of the period.",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "The end time of the period.",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Unit",
			"name": "unit",
			"type": "options",
			"default": "Seconds",
			"description": "The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.",
			"options": [
				{
					"name": "Seconds",
					"value": "Seconds"
				},
				{
					"name": "Microseconds",
					"value": "Microseconds"
				},
				{
					"name": "Milliseconds",
					"value": "Milliseconds"
				},
				{
					"name": "Bytes",
					"value": "Bytes"
				},
				{
					"name": "Kilobytes",
					"value": "Kilobytes"
				},
				{
					"name": "Megabytes",
					"value": "Megabytes"
				},
				{
					"name": "Gigabytes",
					"value": "Gigabytes"
				},
				{
					"name": "Terabytes",
					"value": "Terabytes"
				},
				{
					"name": "Bits",
					"value": "Bits"
				},
				{
					"name": "Kilobits",
					"value": "Kilobits"
				},
				{
					"name": "Megabits",
					"value": "Megabits"
				},
				{
					"name": "Gigabits",
					"value": "Gigabits"
				},
				{
					"name": "Terabits",
					"value": "Terabits"
				},
				{
					"name": "Percent",
					"value": "Percent"
				},
				{
					"name": "Count",
					"value": "Count"
				},
				{
					"name": "Bytes Second",
					"value": "Bytes/Second"
				},
				{
					"name": "Kilobytes Second",
					"value": "Kilobytes/Second"
				},
				{
					"name": "Megabytes Second",
					"value": "Megabytes/Second"
				},
				{
					"name": "Gigabytes Second",
					"value": "Gigabytes/Second"
				},
				{
					"name": "Terabytes Second",
					"value": "Terabytes/Second"
				},
				{
					"name": "Bits Second",
					"value": "Bits/Second"
				},
				{
					"name": "Kilobits Second",
					"value": "Kilobits/Second"
				},
				{
					"name": "Megabits Second",
					"value": "Megabits/Second"
				},
				{
					"name": "Gigabits Second",
					"value": "Gigabits/Second"
				},
				{
					"name": "Terabits Second",
					"value": "Terabits/Second"
				},
				{
					"name": "Count Second",
					"value": "Count/Second"
				},
				{
					"name": "None",
					"value": "None"
				}
			],
			"routing": {
				"send": {
					"property": "unit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Statistics",
			"name": "statistics",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "statistics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsCertificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer TLS Certificates"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetLoadBalancerTlsCertificates",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Load Balancer TLS Certificates",
					"value": "Lightsail_20161128.GetLoadBalancerTlsCertificates"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer TLS Certificates"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The name of the load balancer you associated with your SSL/TLS certificate.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer TLS Certificates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer TLS Certificates"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetLoadBalancerTlsPolicies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer TLS Policies"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetLoadBalancerTlsPolicies",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Load Balancer TLS Policies",
					"value": "Lightsail_20161128.GetLoadBalancerTlsPolicies"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer TLS Policies"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancerTlsPolicies</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer TLS Policies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancer TLS Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetLoadBalancers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetLoadBalancers",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Load Balancers",
					"value": "Lightsail_20161128.GetLoadBalancers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetLoadBalancers</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Load Balancers"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetOperation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operation"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetOperation",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Operation",
					"value": "Lightsail_20161128.GetOperation"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Operation ID",
			"name": "operationId",
			"type": "string",
			"default": "",
			"description": "A GUID used to identify the operation.",
			"routing": {
				"send": {
					"property": "operationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operation"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetOperations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetOperations",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Operations",
					"value": "Lightsail_20161128.GetOperations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operations"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperations</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetOperationsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operations For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetOperationsForResource",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Operations For Resource",
					"value": "Lightsail_20161128.GetOperationsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operations For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the resource for which you are requesting information.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operations For Resource"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetOperationsForResource</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operations For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Operations For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRegions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Regions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRegions",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Regions",
					"value": "Lightsail_20161128.GetRegions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Regions"
					]
				}
			}
		},
		{
			"displayName": "Include Availability Zones",
			"name": "includeAvailabilityZones",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value indicating whether to also include Availability Zones in your get regions request. Availability Zones are indicated with a letter: e.g., <code>us-east-2a</code>.",
			"routing": {
				"send": {
					"property": "includeAvailabilityZones",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Regions"
					]
				}
			}
		},
		{
			"displayName": "Include Relational Database Availability Zones",
			"name": "includeRelationalDatabaseAvailabilityZones",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value indicating whether to also include Availability Zones for databases in your get regions request. Availability Zones are indicated with a letter (e.g., <code>us-east-2a</code>).",
			"routing": {
				"send": {
					"property": "includeRelationalDatabaseAvailabilityZones",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Regions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Regions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabase",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database",
					"value": "Lightsail_20161128.GetRelationalDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the database that you are looking up.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBlueprints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Blueprints"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseBlueprints",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Blueprints",
					"value": "Lightsail_20161128.GetRelationalDatabaseBlueprints"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBlueprints</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Blueprints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Blueprints"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseBundles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Bundles"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseBundles",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Bundles",
					"value": "Lightsail_20161128.GetRelationalDatabaseBundles"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Bundles"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseBundles</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Bundles"
					]
				}
			}
		},
		{
			"displayName": "Include Inactive",
			"name": "includeInactive",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value that indicates whether to include inactive (unavailable) bundles in the response of your request.",
			"routing": {
				"send": {
					"property": "includeInactive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Bundles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Bundles"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Events"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseEvents",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Events",
					"value": "Lightsail_20161128.GetRelationalDatabaseEvents"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Events"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of the database from which to get events.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Events"
					]
				}
			}
		},
		{
			"displayName": "Duration In Minutes",
			"name": "durationInMinutes",
			"type": "number",
			"default": 0,
			"description": "<p>The number of minutes in the past from which to retrieve events. For example, to get all events from the past 2 hours, enter 120.</p> <p>Default: <code>60</code> </p> <p>The minimum is 1 and the maximum is 14 days (20160 minutes).</p>",
			"routing": {
				"send": {
					"property": "durationInMinutes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Events"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseEvents</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogEvents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Events"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseLogEvents",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Log Events",
					"value": "Lightsail_20161128.GetRelationalDatabaseLogEvents"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Events"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your database for which to get log events.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Events"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Log Stream Name",
			"name": "logStreamName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the log stream.</p> <p>Use the <code>get relational database log streams</code> operation to get a list of available log streams.</p>",
			"routing": {
				"send": {
					"property": "logStreamName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Events"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "<p>The start of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Events"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "<p>The end of the time interval from which to get log events.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Events"
					]
				}
			}
		},
		{
			"displayName": "Start From Head",
			"name": "startFromHead",
			"type": "boolean",
			"default": true,
			"description": "<p>Parameter to specify if the log should start from head or tail. If <code>true</code> is specified, the log event starts from the head of the log. If <code>false</code> is specified, the log event starts from the tail of the log.</p> <note> <p>For PostgreSQL, the default value of <code>false</code> is the only option available.</p> </note>",
			"routing": {
				"send": {
					"property": "startFromHead",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Events"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next or previous page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseLogEvents</code> request. If your results are paginated, the response will return a next forward token and/or next backward token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Events"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Events"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseLogStreams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Streams"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseLogStreams",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Log Streams",
					"value": "Lightsail_20161128.GetRelationalDatabaseLogStreams"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Streams"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your database for which to get log streams.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Streams"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Log Streams"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Master User Password"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseMasterUserPassword",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Master User Password",
					"value": "Lightsail_20161128.GetRelationalDatabaseMasterUserPassword"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Master User Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your database for which to get the master user password.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Master User Password"
					]
				}
			}
		},
		{
			"displayName": "Password Version",
			"name": "passwordVersion",
			"type": "options",
			"default": "CURRENT",
			"description": "<p>The password version to return.</p> <p>Specifying <code>CURRENT</code> or <code>PREVIOUS</code> returns the current or previous passwords respectively. Specifying <code>PENDING</code> returns the newest version of the password that will rotate to <code>CURRENT</code>. After the <code>PENDING</code> password rotates to <code>CURRENT</code>, the <code>PENDING</code> password is no longer available.</p> <p>Default: <code>CURRENT</code> </p>",
			"options": [
				{
					"name": "CURRENT",
					"value": "CURRENT"
				},
				{
					"name": "PREVIOUS",
					"value": "PREVIOUS"
				},
				{
					"name": "PENDING",
					"value": "PENDING"
				}
			],
			"routing": {
				"send": {
					"property": "passwordVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Master User Password"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Master User Password"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseMetricData",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Metric Data",
					"value": "Lightsail_20161128.GetRelationalDatabaseMetricData"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your database from which to get metric data.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Name",
			"name": "metricName",
			"type": "options",
			"default": "CPUUtilization",
			"description": "<p>The metric for which you want to return information.</p> <p>Valid relational database metric names are listed below, along with the most useful <code>statistics</code> to include in your request, and the published <code>unit</code> value. All relational database metric data is available in 1-minute (60 seconds) granularity.</p> <ul> <li> <p> <b> <code>CPUUtilization</code> </b> - The percentage of CPU utilization currently in use on the database.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Percent</code>.</p> </li> <li> <p> <b> <code>DatabaseConnections</code> </b> - The number of database connections in use.</p> <p> <code>Statistics</code>: The most useful statistics are <code>Maximum</code> and <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>DiskQueueDepth</code> </b> - The number of outstanding IOs (read/write requests) that are waiting to access the disk.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Count</code>.</p> </li> <li> <p> <b> <code>FreeStorageSpace</code> </b> - The amount of available storage space.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Sum</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes</code>.</p> </li> <li> <p> <b> <code>NetworkReceiveThroughput</code> </b> - The incoming (Receive) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> <li> <p> <b> <code>NetworkTransmitThroughput</code> </b> - The outgoing (Transmit) network traffic on the database, including both customer database traffic and AWS traffic used for monitoring and replication.</p> <p> <code>Statistics</code>: The most useful statistic is <code>Average</code>.</p> <p> <code>Unit</code>: The published unit is <code>Bytes/Second</code>.</p> </li> </ul>",
			"options": [
				{
					"name": "CPU Utilization",
					"value": "CPUUtilization"
				},
				{
					"name": "Database Connections",
					"value": "DatabaseConnections"
				},
				{
					"name": "Disk Queue Depth",
					"value": "DiskQueueDepth"
				},
				{
					"name": "Free Storage Space",
					"value": "FreeStorageSpace"
				},
				{
					"name": "Network Receive Throughput",
					"value": "NetworkReceiveThroughput"
				},
				{
					"name": "Network Transmit Throughput",
					"value": "NetworkTransmitThroughput"
				}
			],
			"routing": {
				"send": {
					"property": "metricName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Period",
			"name": "period",
			"type": "number",
			"default": 0,
			"description": "<p>The granularity, in seconds, of the returned data points.</p> <p>All relational database metric data is available in 1-minute (60 seconds) granularity.</p>",
			"routing": {
				"send": {
					"property": "period",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "<p>The start of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use a start time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the start time.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "<p>The end of the time interval from which to get metric data.</p> <p>Constraints:</p> <ul> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Specified in the Unix time format.</p> <p>For example, if you wish to use an end time of October 1, 2018, at 8 PM UTC, then you input <code>1538424000</code> as the end time.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Unit",
			"name": "unit",
			"type": "options",
			"default": "Seconds",
			"description": "The unit for the metric data request. Valid units depend on the metric data being requested. For the valid units with each available metric, see the <code>metricName</code> parameter.",
			"options": [
				{
					"name": "Seconds",
					"value": "Seconds"
				},
				{
					"name": "Microseconds",
					"value": "Microseconds"
				},
				{
					"name": "Milliseconds",
					"value": "Milliseconds"
				},
				{
					"name": "Bytes",
					"value": "Bytes"
				},
				{
					"name": "Kilobytes",
					"value": "Kilobytes"
				},
				{
					"name": "Megabytes",
					"value": "Megabytes"
				},
				{
					"name": "Gigabytes",
					"value": "Gigabytes"
				},
				{
					"name": "Terabytes",
					"value": "Terabytes"
				},
				{
					"name": "Bits",
					"value": "Bits"
				},
				{
					"name": "Kilobits",
					"value": "Kilobits"
				},
				{
					"name": "Megabits",
					"value": "Megabits"
				},
				{
					"name": "Gigabits",
					"value": "Gigabits"
				},
				{
					"name": "Terabits",
					"value": "Terabits"
				},
				{
					"name": "Percent",
					"value": "Percent"
				},
				{
					"name": "Count",
					"value": "Count"
				},
				{
					"name": "Bytes Second",
					"value": "Bytes/Second"
				},
				{
					"name": "Kilobytes Second",
					"value": "Kilobytes/Second"
				},
				{
					"name": "Megabytes Second",
					"value": "Megabytes/Second"
				},
				{
					"name": "Gigabytes Second",
					"value": "Gigabytes/Second"
				},
				{
					"name": "Terabytes Second",
					"value": "Terabytes/Second"
				},
				{
					"name": "Bits Second",
					"value": "Bits/Second"
				},
				{
					"name": "Kilobits Second",
					"value": "Kilobits/Second"
				},
				{
					"name": "Megabits Second",
					"value": "Megabits/Second"
				},
				{
					"name": "Gigabits Second",
					"value": "Gigabits/Second"
				},
				{
					"name": "Terabits Second",
					"value": "Terabits/Second"
				},
				{
					"name": "Count Second",
					"value": "Count/Second"
				},
				{
					"name": "None",
					"value": "None"
				}
			],
			"routing": {
				"send": {
					"property": "unit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Statistics",
			"name": "statistics",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The statistic for the metric.</p> <p>The following statistics are available:</p> <ul> <li> <p> <code>Minimum</code> - The lowest value observed during the specified period. Use this value to determine low volumes of activity for your application.</p> </li> <li> <p> <code>Maximum</code> - The highest value observed during the specified period. Use this value to determine high volumes of activity for your application.</p> </li> <li> <p> <code>Sum</code> - All values submitted for the matching metric added together. You can use this statistic to determine the total volume of a metric.</p> </li> <li> <p> <code>Average</code> - The value of Sum / SampleCount during the specified period. By comparing this statistic with the Minimum and Maximum values, you can determine the full scope of a metric and how close the average use is to the Minimum and Maximum values. This comparison helps you to know when to increase or decrease your resources.</p> </li> <li> <p> <code>SampleCount</code> - The count, or number, of data points used for the statistical calculation.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "statistics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseParameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Parameters"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseParameters",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Parameters",
					"value": "Lightsail_20161128.GetRelationalDatabaseParameters"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Parameters"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your database for which to get parameters.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Parameters"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseParameters</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Parameters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Parameters"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseSnapshot",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Snapshot",
					"value": "Lightsail_20161128.GetRelationalDatabaseSnapshot"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Snapshot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Snapshot Name",
			"name": "relationalDatabaseSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of the database snapshot for which to get information.",
			"routing": {
				"send": {
					"property": "relationalDatabaseSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Snapshot"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseSnapshots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Snapshots"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabaseSnapshots",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Database Snapshots",
					"value": "Lightsail_20161128.GetRelationalDatabaseSnapshots"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabaseSnapshots</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Snapshots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Database Snapshots"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetRelationalDatabases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Databases"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetRelationalDatabases",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Relational Databases",
					"value": "Lightsail_20161128.GetRelationalDatabases"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Databases"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetRelationalDatabases</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Databases"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Relational Databases"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetStaticIp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Static Ip"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetStaticIp",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Static Ip",
					"value": "Lightsail_20161128.GetStaticIp"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Static Ip"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Static Ip Name",
			"name": "staticIpName",
			"type": "string",
			"default": "",
			"description": "The name of the static IP in Lightsail.",
			"routing": {
				"send": {
					"property": "staticIpName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Static Ip"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Static Ip"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.GetStaticIps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Static Ips"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.GetStaticIps",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Get Static Ips",
					"value": "Lightsail_20161128.GetStaticIps"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Static Ips"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"type": "string",
			"default": "",
			"description": "<p>The token to advance to the next page of results from your request.</p> <p>To get a page token, perform an initial <code>GetStaticIps</code> request. If your results are paginated, the response will return a next page token that you can specify as the page token in a subsequent request.</p>",
			"routing": {
				"send": {
					"property": "pageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Static Ips"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Static Ips"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.ImportKeyPair",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Key Pair"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.ImportKeyPair",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Import Key Pair",
					"value": "Lightsail_20161128.ImportKeyPair"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Key Pair"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key Pair Name",
			"name": "keyPairName",
			"type": "string",
			"default": "",
			"description": "The name of the key pair for which you want to import the public key.",
			"routing": {
				"send": {
					"property": "keyPairName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Key Pair"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Public Key Base 64",
			"name": "publicKeyBase64",
			"type": "string",
			"default": "",
			"description": "A base64-encoded public key of the <code>ssh-rsa</code> type.",
			"routing": {
				"send": {
					"property": "publicKeyBase64",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Key Pair"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Key Pair"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.IsVpcPeered",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Is Vpc Peered"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.IsVpcPeered",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Is Vpc Peered",
					"value": "Lightsail_20161128.IsVpcPeered"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Is Vpc Peered"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Is Vpc Peered"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.OpenInstancePublicPorts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Open Instance Public Ports"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.OpenInstancePublicPorts",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Open Instance Public Ports",
					"value": "Lightsail_20161128.OpenInstancePublicPorts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Open Instance Public Ports"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Port Info",
			"name": "portInfo",
			"type": "json",
			"default": "{\n  \"toPort\": {},\n  \"protocol\": {},\n  \"cidrs\": {},\n  \"ipv6Cidrs\": {},\n  \"cidrListAliases\": {}\n}",
			"description": "An object to describe the ports to open for the specified instance.",
			"routing": {
				"send": {
					"property": "portInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Open Instance Public Ports"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance for which to open ports.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Open Instance Public Ports"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Open Instance Public Ports"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.PeerVpc",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Peer Vpc"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.PeerVpc",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Peer Vpc",
					"value": "Lightsail_20161128.PeerVpc"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Peer Vpc"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Peer Vpc"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.PutAlarm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.PutAlarm",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Put Alarm",
					"value": "Lightsail_20161128.PutAlarm"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alarm Name",
			"name": "alarmName",
			"type": "string",
			"default": "",
			"description": "The name for the alarm. Specify the name of an existing alarm to update, and overwrite the previous configuration of the alarm.",
			"routing": {
				"send": {
					"property": "alarmName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Name",
			"name": "metricName",
			"type": "options",
			"default": "CPUUtilization",
			"description": "<p>The name of the metric to associate with the alarm.</p> <p>You can configure up to two alarms per metric.</p> <p>The following metrics are available for each resource type:</p> <ul> <li> <p> <b>Instances</b>: <code>BurstCapacityPercentage</code>, <code>BurstCapacityTime</code>, <code>CPUUtilization</code>, <code>NetworkIn</code>, <code>NetworkOut</code>, <code>StatusCheckFailed</code>, <code>StatusCheckFailed_Instance</code>, and <code>StatusCheckFailed_System</code>.</p> </li> <li> <p> <b>Load balancers</b>: <code>ClientTLSNegotiationErrorCount</code>, <code>HealthyHostCount</code>, <code>UnhealthyHostCount</code>, <code>HTTPCode_LB_4XX_Count</code>, <code>HTTPCode_LB_5XX_Count</code>, <code>HTTPCode_Instance_2XX_Count</code>, <code>HTTPCode_Instance_3XX_Count</code>, <code>HTTPCode_Instance_4XX_Count</code>, <code>HTTPCode_Instance_5XX_Count</code>, <code>InstanceResponseTime</code>, <code>RejectedConnectionCount</code>, and <code>RequestCount</code>.</p> </li> <li> <p> <b>Relational databases</b>: <code>CPUUtilization</code>, <code>DatabaseConnections</code>, <code>DiskQueueDepth</code>, <code>FreeStorageSpace</code>, <code>NetworkReceiveThroughput</code>, and <code>NetworkTransmitThroughput</code>.</p> </li> </ul> <p>For more information about these metrics, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-resource-health-metrics#available-metrics\">Metrics available in Lightsail</a>.</p>",
			"options": [
				{
					"name": "CPU Utilization",
					"value": "CPUUtilization"
				},
				{
					"name": "Network In",
					"value": "NetworkIn"
				},
				{
					"name": "Network Out",
					"value": "NetworkOut"
				},
				{
					"name": "Status Check Failed",
					"value": "StatusCheckFailed"
				},
				{
					"name": "Status Check Failed Instance",
					"value": "StatusCheckFailed_Instance"
				},
				{
					"name": "Status Check Failed System",
					"value": "StatusCheckFailed_System"
				},
				{
					"name": "Client TLS Negotiation Error Count",
					"value": "ClientTLSNegotiationErrorCount"
				},
				{
					"name": "Healthy Host Count",
					"value": "HealthyHostCount"
				},
				{
					"name": "Unhealthy Host Count",
					"value": "UnhealthyHostCount"
				},
				{
					"name": "HTTP Code LB 4 XX Count",
					"value": "HTTPCode_LB_4XX_Count"
				},
				{
					"name": "HTTP Code LB 5 XX Count",
					"value": "HTTPCode_LB_5XX_Count"
				},
				{
					"name": "HTTP Code Instance 2 XX Count",
					"value": "HTTPCode_Instance_2XX_Count"
				},
				{
					"name": "HTTP Code Instance 3 XX Count",
					"value": "HTTPCode_Instance_3XX_Count"
				},
				{
					"name": "HTTP Code Instance 4 XX Count",
					"value": "HTTPCode_Instance_4XX_Count"
				},
				{
					"name": "HTTP Code Instance 5 XX Count",
					"value": "HTTPCode_Instance_5XX_Count"
				},
				{
					"name": "Instance Response Time",
					"value": "InstanceResponseTime"
				},
				{
					"name": "Rejected Connection Count",
					"value": "RejectedConnectionCount"
				},
				{
					"name": "Request Count",
					"value": "RequestCount"
				},
				{
					"name": "Database Connections",
					"value": "DatabaseConnections"
				},
				{
					"name": "Disk Queue Depth",
					"value": "DiskQueueDepth"
				},
				{
					"name": "Free Storage Space",
					"value": "FreeStorageSpace"
				},
				{
					"name": "Network Receive Throughput",
					"value": "NetworkReceiveThroughput"
				},
				{
					"name": "Network Transmit Throughput",
					"value": "NetworkTransmitThroughput"
				},
				{
					"name": "Burst Capacity Time",
					"value": "BurstCapacityTime"
				},
				{
					"name": "Burst Capacity Percentage",
					"value": "BurstCapacityPercentage"
				}
			],
			"routing": {
				"send": {
					"property": "metricName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Monitored Resource Name",
			"name": "monitoredResourceName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the Lightsail resource that will be monitored.</p> <p>Instances, load balancers, and relational databases are the only Lightsail resources that can currently be monitored by alarms.</p>",
			"routing": {
				"send": {
					"property": "monitoredResourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Comparison Operator",
			"name": "comparisonOperator",
			"type": "options",
			"default": "GreaterThanOrEqualToThreshold",
			"description": "The arithmetic operation to use when comparing the specified statistic to the threshold. The specified statistic value is used as the first operand.",
			"options": [
				{
					"name": "Greater Than Or Equal To Threshold",
					"value": "GreaterThanOrEqualToThreshold"
				},
				{
					"name": "Greater Than Threshold",
					"value": "GreaterThanThreshold"
				},
				{
					"name": "Less Than Threshold",
					"value": "LessThanThreshold"
				},
				{
					"name": "Less Than Or Equal To Threshold",
					"value": "LessThanOrEqualToThreshold"
				}
			],
			"routing": {
				"send": {
					"property": "comparisonOperator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Threshold",
			"name": "threshold",
			"type": "number",
			"default": 0,
			"description": "The value against which the specified statistic is compared.",
			"routing": {
				"send": {
					"property": "threshold",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Evaluation Periods",
			"name": "evaluationPeriods",
			"type": "number",
			"default": 0,
			"description": "<p>The number of most recent periods over which data is compared to the specified threshold. If you are setting an \"M out of N\" alarm, this value (<code>evaluationPeriods</code>) is the N.</p> <p>If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies the rolling period of time in which data points are evaluated.</p> <p>Each evaluation period is five minutes long. For example, specify an evaluation period of 24 to evaluate a metric over a rolling period of two hours.</p> <p>You can specify a minimum valuation period of 1 (5 minutes), and a maximum evaluation period of 288 (24 hours).</p>",
			"routing": {
				"send": {
					"property": "evaluationPeriods",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"displayName": "Datapoints To Alarm",
			"name": "datapointsToAlarm",
			"type": "number",
			"default": 0,
			"description": "The number of data points that must be not within the specified threshold to trigger the alarm. If you are setting an \"M out of N\" alarm, this value (<code>datapointsToAlarm</code>) is the M.",
			"routing": {
				"send": {
					"property": "datapointsToAlarm",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"displayName": "Treat Missing Data",
			"name": "treatMissingData",
			"type": "options",
			"default": "breaching",
			"description": "<p>Sets how this alarm will handle missing data points.</p> <p>An alarm can treat missing data in the following ways:</p> <ul> <li> <p> <code>breaching</code> - Assume the missing data is not within the threshold. Missing data counts towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>notBreaching</code> - Assume the missing data is within the threshold. Missing data does not count towards the number of times the metric is not within the threshold.</p> </li> <li> <p> <code>ignore</code> - Ignore the missing data. Maintains the current alarm state.</p> </li> <li> <p> <code>missing</code> - Missing data is treated as missing.</p> </li> </ul> <p>If <code>treatMissingData</code> is not specified, the default behavior of <code>missing</code> is used.</p>",
			"options": [
				{
					"name": "Breaching",
					"value": "breaching"
				},
				{
					"name": "Not Breaching",
					"value": "notBreaching"
				},
				{
					"name": "Ignore",
					"value": "ignore"
				},
				{
					"name": "Missing",
					"value": "missing"
				}
			],
			"routing": {
				"send": {
					"property": "treatMissingData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"displayName": "Contact Protocols",
			"name": "contactProtocols",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The contact protocols to use for the alarm, such as <code>Email</code>, <code>SMS</code> (text messaging), or both.</p> <p>A notification is sent via the specified contact protocol if notifications are enabled for the alarm, and when the alarm is triggered.</p> <p>A notification is not sent if a contact protocol is not specified, if the specified contact protocol is not configured in the Amazon Web Services Region, or if notifications are not enabled for the alarm using the <code>notificationEnabled</code> paramater.</p> <p>Use the <code>CreateContactMethod</code> action to configure a contact protocol in an Amazon Web Services Region.</p>",
			"routing": {
				"send": {
					"property": "contactProtocols",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"displayName": "Notification Triggers",
			"name": "notificationTriggers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The alarm states that trigger a notification.</p> <p>An alarm has the following possible states:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul> <p>When you specify a notification trigger, the <code>ALARM</code> state must be specified. The <code>INSUFFICIENT_DATA</code> and <code>OK</code> states can be specified in addition to the <code>ALARM</code> state.</p> <ul> <li> <p>If you specify <code>OK</code> as an alarm trigger, a notification is sent when the alarm switches from an <code>ALARM</code> or <code>INSUFFICIENT_DATA</code> alarm state to an <code>OK</code> state. This can be thought of as an <i>all clear</i> alarm notification.</p> </li> <li> <p>If you specify <code>INSUFFICIENT_DATA</code> as the alarm trigger, a notification is sent when the alarm switches from an <code>OK</code> or <code>ALARM</code> alarm state to an <code>INSUFFICIENT_DATA</code> state.</p> </li> </ul> <p>The notification trigger defaults to <code>ALARM</code> if you don't specify this parameter.</p>",
			"routing": {
				"send": {
					"property": "notificationTriggers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"displayName": "Notification Enabled",
			"name": "notificationEnabled",
			"type": "boolean",
			"default": true,
			"description": "<p>Indicates whether the alarm is enabled.</p> <p>Notifications are enabled by default if you don't specify this parameter.</p>",
			"routing": {
				"send": {
					"property": "notificationEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.PutInstancePublicPorts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Instance Public Ports"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.PutInstancePublicPorts",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Put Instance Public Ports",
					"value": "Lightsail_20161128.PutInstancePublicPorts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Instance Public Ports"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Port Infos",
			"name": "portInfos",
			"type": "json",
			"default": "[\n  {\n    \"toPort\": {},\n    \"protocol\": {},\n    \"cidrs\": {},\n    \"ipv6Cidrs\": {},\n    \"cidrListAliases\": {}\n  }\n]",
			"description": "An array of objects to describe the ports to open for the specified instance.",
			"routing": {
				"send": {
					"property": "portInfos",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Instance Public Ports"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance for which to open ports.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Instance Public Ports"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Instance Public Ports"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.RebootInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.RebootInstance",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Reboot Instance",
					"value": "Lightsail_20161128.RebootInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance to reboot.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.RebootRelationalDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Relational Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.RebootRelationalDatabase",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Reboot Relational Database",
					"value": "Lightsail_20161128.RebootRelationalDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your database to reboot.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Relational Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.RegisterContainerImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Container Image"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.RegisterContainerImage",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Register Container Image",
					"value": "Lightsail_20161128.RegisterContainerImage"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Container Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "The name of the container service for which to register a container image.",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Container Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Label",
			"name": "label",
			"type": "string",
			"default": "",
			"description": "<p>The label for the container image when it's registered to the container service.</p> <p>Use a descriptive label that you can use to track the different versions of your registered container images.</p> <p>Use the <code>GetContainerImages</code> action to return the container images registered to a Lightsail container service. The label is the <code>&lt;imagelabel&gt;</code> portion of the following image name example:</p> <ul> <li> <p> <code>:container-service-1.&lt;imagelabel&gt;.1</code> </p> </li> </ul> <p>If the name of your container service is <code>mycontainerservice</code>, and the label that you specify is <code>mystaticwebsite</code>, then the name of the registered container image will be <code>:mycontainerservice.mystaticwebsite.1</code>.</p> <p>The number at the end of these image name examples represents the version of the registered container image. If you push and register another container image to the same Lightsail container service, with the same label, then the version number for the new registered container image will be <code>2</code>. If you push and register another container image, the version number will be <code>3</code>, and so on.</p>",
			"routing": {
				"send": {
					"property": "label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Container Image"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Digest",
			"name": "digest",
			"type": "string",
			"default": "",
			"description": "The digest of the container image to be registered.",
			"routing": {
				"send": {
					"property": "digest",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Container Image"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Container Image"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Release Static Ip"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.ReleaseStaticIp",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Release Static Ip",
					"value": "Lightsail_20161128.ReleaseStaticIp"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Release Static Ip"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Static Ip Name",
			"name": "staticIpName",
			"type": "string",
			"default": "",
			"description": "The name of the static IP to delete.",
			"routing": {
				"send": {
					"property": "staticIpName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Release Static Ip"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Release Static Ip"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.ResetDistributionCache",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Distribution Cache"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.ResetDistributionCache",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Reset Distribution Cache",
					"value": "Lightsail_20161128.ResetDistributionCache"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Distribution Cache"
					]
				}
			}
		},
		{
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the distribution for which to reset cache.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Distribution Cache"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Distribution Cache"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.SendContactMethodVerification",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Contact Method Verification"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.SendContactMethodVerification",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Send Contact Method Verification",
					"value": "Lightsail_20161128.SendContactMethodVerification"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Contact Method Verification"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Protocol",
			"name": "protocol",
			"type": "options",
			"default": "Email",
			"description": "The protocol to verify, such as <code>Email</code> or <code>SMS</code> (text messaging).",
			"options": [
				{
					"name": "Email",
					"value": "Email"
				}
			],
			"routing": {
				"send": {
					"property": "protocol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Contact Method Verification"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Contact Method Verification"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.SetIpAddressType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.SetIpAddressType",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Set Ip Address Type",
					"value": "Lightsail_20161128.SetIpAddressType"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Ip Address Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Type",
			"name": "resourceType",
			"type": "options",
			"default": "ContainerService",
			"description": "<p>The resource type.</p> <p>The possible values are <code>Distribution</code>, <code>Instance</code>, and <code>LoadBalancer</code>.</p> <note> <p>Distribution-related APIs are available only in the N. Virginia (<code>us-east-1</code>) Amazon Web Services Region. Set your Amazon Web Services Region configuration to <code>us-east-1</code> to create, view, or edit distributions.</p> </note>",
			"options": [
				{
					"name": "Container Service",
					"value": "ContainerService"
				},
				{
					"name": "Instance",
					"value": "Instance"
				},
				{
					"name": "Static Ip",
					"value": "StaticIp"
				},
				{
					"name": "Key Pair",
					"value": "KeyPair"
				},
				{
					"name": "Instance Snapshot",
					"value": "InstanceSnapshot"
				},
				{
					"name": "Domain",
					"value": "Domain"
				},
				{
					"name": "Peered Vpc",
					"value": "PeeredVpc"
				},
				{
					"name": "Load Balancer",
					"value": "LoadBalancer"
				},
				{
					"name": "Load Balancer TLS Certificate",
					"value": "LoadBalancerTlsCertificate"
				},
				{
					"name": "Disk",
					"value": "Disk"
				},
				{
					"name": "Disk Snapshot",
					"value": "DiskSnapshot"
				},
				{
					"name": "Relational Database",
					"value": "RelationalDatabase"
				},
				{
					"name": "Relational Database Snapshot",
					"value": "RelationalDatabaseSnapshot"
				},
				{
					"name": "Export Snapshot Record",
					"value": "ExportSnapshotRecord"
				},
				{
					"name": "Cloud Formation Stack Record",
					"value": "CloudFormationStackRecord"
				},
				{
					"name": "Alarm",
					"value": "Alarm"
				},
				{
					"name": "Contact Method",
					"value": "ContactMethod"
				},
				{
					"name": "Distribution",
					"value": "Distribution"
				},
				{
					"name": "Certificate",
					"value": "Certificate"
				},
				{
					"name": "Bucket",
					"value": "Bucket"
				}
			],
			"routing": {
				"send": {
					"property": "resourceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Ip Address Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the resource for which to set the IP address type.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Ip Address Type"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ip Address Type",
			"name": "ipAddressType",
			"type": "options",
			"default": "dualstack",
			"description": "<p>The IP address type to set for the specified resource.</p> <p>The possible values are <code>ipv4</code> for IPv4 only, and <code>dualstack</code> for IPv4 and IPv6.</p>",
			"options": [
				{
					"name": "Dualstack",
					"value": "dualstack"
				},
				{
					"name": "Ipv 4",
					"value": "ipv4"
				}
			],
			"routing": {
				"send": {
					"property": "ipAddressType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Ip Address Type"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.SetResourceAccessForBucket",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Resource Access For Bucket"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.SetResourceAccessForBucket",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Set Resource Access For Bucket",
					"value": "Lightsail_20161128.SetResourceAccessForBucket"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Resource Access For Bucket"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the Lightsail instance for which to set bucket access. The instance must be in a running or stopped state.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Resource Access For Bucket"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "The name of the bucket for which to set access to another Lightsail resource.",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Resource Access For Bucket"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access",
			"name": "access",
			"type": "options",
			"default": "allow",
			"description": "<p>The access setting.</p> <p>The following access settings are available:</p> <ul> <li> <p> <code>allow</code> - Allows access to the bucket and its objects.</p> </li> <li> <p> <code>deny</code> - Denies access to the bucket and its objects. Use this setting to remove access for a resource previously set to <code>allow</code>.</p> </li> </ul>",
			"options": [
				{
					"name": "Allow",
					"value": "allow"
				},
				{
					"name": "Deny",
					"value": "deny"
				}
			],
			"routing": {
				"send": {
					"property": "access",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Resource Access For Bucket"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Set Resource Access For Bucket"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.StartGUISession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start GUI Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.StartGUISession",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Start GUI Session",
					"value": "Lightsail_20161128.StartGUISession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start GUI Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The resource name.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start GUI Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start GUI Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.StartInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.StartInstance",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Start Instance",
					"value": "Lightsail_20161128.StartInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance (a virtual private server) to start.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.StartRelationalDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Relational Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.StartRelationalDatabase",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Start Relational Database",
					"value": "Lightsail_20161128.StartRelationalDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your database to start.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Relational Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.StopGUISession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop GUI Session"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.StopGUISession",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Stop GUI Session",
					"value": "Lightsail_20161128.StopGUISession"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop GUI Session"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The resource name.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop GUI Session"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop GUI Session"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.StopInstance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Instance"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.StopInstance",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Stop Instance",
					"value": "Lightsail_20161128.StopInstance"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance (a virtual private server) to stop.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Instance"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"type": "boolean",
			"default": true,
			"description": "<p>When set to <code>True</code>, forces a Lightsail instance that is stuck in a <code>stopping</code> state to stop.</p> <important> <p>Only use the <code>force</code> parameter if your instance is stuck in the <code>stopping</code> state. In any other state, your instance should stop normally without adding this parameter to your API request.</p> </important>",
			"routing": {
				"send": {
					"property": "force",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.StopRelationalDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Relational Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.StopRelationalDatabase",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Stop Relational Database",
					"value": "Lightsail_20161128.StopRelationalDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your database to stop.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Relational Database Snapshot Name",
			"name": "relationalDatabaseSnapshotName",
			"type": "string",
			"default": "",
			"description": "The name of your new database snapshot to be created before stopping your database.",
			"routing": {
				"send": {
					"property": "relationalDatabaseSnapshotName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Relational Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Tag Resource",
					"value": "Lightsail_20161128.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the resource to which you are adding tags.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource to which you want to add a tag.",
			"routing": {
				"send": {
					"property": "resourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "The tag key and optional value.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.TestAlarm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Alarm"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.TestAlarm",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Test Alarm",
					"value": "Lightsail_20161128.TestAlarm"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alarm Name",
			"name": "alarmName",
			"type": "string",
			"default": "",
			"description": "The name of the alarm to test.",
			"routing": {
				"send": {
					"property": "alarmName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Alarm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "OK",
			"description": "<p>The alarm state to test.</p> <p>An alarm has the following possible states that can be tested:</p> <ul> <li> <p> <code>ALARM</code> - The metric is outside of the defined threshold.</p> </li> <li> <p> <code>INSUFFICIENT_DATA</code> - The alarm has just started, the metric is not available, or not enough data is available for the metric to determine the alarm state.</p> </li> <li> <p> <code>OK</code> - The metric is within the defined threshold.</p> </li> </ul>",
			"options": [
				{
					"name": "OK",
					"value": "OK"
				},
				{
					"name": "ALARM",
					"value": "ALARM"
				},
				{
					"name": "INSUFFICIENT DATA",
					"value": "INSUFFICIENT_DATA"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Alarm"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Alarm"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UnpeerVpc",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unpeer Vpc"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UnpeerVpc",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Unpeer Vpc",
					"value": "Lightsail_20161128.UnpeerVpc"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unpeer Vpc"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unpeer Vpc"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Untag Resource",
					"value": "Lightsail_20161128.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the resource from which you are removing a tag.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource from which you want to remove a tag.",
			"routing": {
				"send": {
					"property": "resourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The tag keys to delete from the specified resource.",
			"routing": {
				"send": {
					"property": "tagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateBucket",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateBucket",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Bucket",
					"value": "Lightsail_20161128.UpdateBucket"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "The name of the bucket to update.",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket"
					]
				}
			}
		},
		{
			"displayName": "Access Rules",
			"name": "accessRules",
			"type": "json",
			"default": "{\n  \"allowPublicOverrides\": {}\n}",
			"description": "An object that sets the public accessibility of objects in the specified bucket.",
			"routing": {
				"send": {
					"property": "accessRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket"
					]
				}
			}
		},
		{
			"displayName": "Versioning",
			"name": "versioning",
			"type": "string",
			"default": "",
			"description": "<p>Specifies whether to enable or suspend versioning of objects in the bucket.</p> <p>The following options can be specified:</p> <ul> <li> <p> <code>Enabled</code> - Enables versioning of objects in the specified bucket.</p> </li> <li> <p> <code>Suspended</code> - Suspends versioning of objects in the specified bucket. Existing object versions are retained.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "versioning",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket"
					]
				}
			}
		},
		{
			"displayName": "Readonly Access Accounts",
			"name": "readonlyAccessAccounts",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>An array of strings to specify the Amazon Web Services account IDs that can access the bucket.</p> <p>You can give a maximum of 10 Amazon Web Services accounts access to a bucket.</p>",
			"routing": {
				"send": {
					"property": "readonlyAccessAccounts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket"
					]
				}
			}
		},
		{
			"displayName": "Access Log Config",
			"name": "accessLogConfig",
			"type": "json",
			"default": "{\n  \"destination\": {},\n  \"prefix\": {}\n}",
			"description": "An object that describes the access log configuration for the bucket.",
			"routing": {
				"send": {
					"property": "accessLogConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateBucketBundle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket Bundle"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateBucketBundle",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Bucket Bundle",
					"value": "Lightsail_20161128.UpdateBucketBundle"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket Bundle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "The name of the bucket for which to update the bundle.",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket Bundle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bundle ID",
			"name": "bundleId",
			"type": "string",
			"default": "",
			"description": "<p>The ID of the new bundle to apply to the bucket.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetBucketBundles.html\">GetBucketBundles</a> action to get a list of bundle IDs that you can specify.</p>",
			"routing": {
				"send": {
					"property": "bundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket Bundle"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Bucket Bundle"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateContainerService",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Container Service"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateContainerService",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Container Service",
					"value": "Lightsail_20161128.UpdateContainerService"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Container Service"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "string",
			"default": "",
			"description": "The name of the container service to update.",
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Container Service"
					]
				}
			}
		},
		{
			"displayName": "Power",
			"name": "power",
			"type": "options",
			"default": "nano",
			"description": "<p>The power for the container service.</p> <p>The power specifies the amount of memory, vCPUs, and base monthly cost of each node of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p> <p>Use the <code>GetContainerServicePowers</code> action to view the specifications of each power option.</p>",
			"options": [
				{
					"name": "Nano",
					"value": "nano"
				},
				{
					"name": "Micro",
					"value": "micro"
				},
				{
					"name": "Small",
					"value": "small"
				},
				{
					"name": "Medium",
					"value": "medium"
				},
				{
					"name": "Large",
					"value": "large"
				},
				{
					"name": "Xlarge",
					"value": "xlarge"
				}
			],
			"routing": {
				"send": {
					"property": "power",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Container Service"
					]
				}
			}
		},
		{
			"displayName": "Scale",
			"name": "scale",
			"type": "number",
			"default": 0,
			"description": "<p>The scale for the container service.</p> <p>The scale specifies the allocated compute nodes of the container service. The <code>power</code> and <code>scale</code> of a container service makes up its configured capacity. To determine the monthly price of your container service, multiply the base price of the <code>power</code> with the <code>scale</code> (the number of nodes) of the service.</p>",
			"routing": {
				"send": {
					"property": "scale",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Container Service"
					]
				}
			}
		},
		{
			"displayName": "Is Disabled",
			"name": "isDisabled",
			"type": "boolean",
			"default": true,
			"description": "A Boolean value to indicate whether the container service is disabled.",
			"routing": {
				"send": {
					"property": "isDisabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Container Service"
					]
				}
			}
		},
		{
			"displayName": "Public Domain Names",
			"name": "publicDomainNames",
			"type": "json",
			"default": "{}",
			"description": "<p>The public domain names to use with the container service, such as <code>example.com</code> and <code>www.example.com</code>.</p> <p>You can specify up to four public domain names for a container service. The domain names that you specify are used when you create a deployment with a container configured as the public endpoint of your container service.</p> <p>If you don't specify public domain names, then you can use the default domain of the container service.</p> <important> <p>You must create and validate an SSL/TLS certificate before you can use public domain names with your container service. Use the <code>CreateCertificate</code> action to create a certificate for the public domain names you want to use with your container service.</p> </important> <p>You can specify public domain names using a string to array map as shown in the example later on this page.</p>",
			"routing": {
				"send": {
					"property": "publicDomainNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Container Service"
					]
				}
			}
		},
		{
			"displayName": "Private Registry Access",
			"name": "privateRegistryAccess",
			"type": "json",
			"default": "{\n  \"ecrImagePullerRole\": {\n    \"isActive\": {}\n  }\n}",
			"description": "<p>An object to describe the configuration for the container service to access private container image repositories, such as Amazon Elastic Container Registry (Amazon ECR) private repositories.</p> <p>For more information, see <a href=\"https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-container-service-ecr-private-repo-access\">Configuring access to an Amazon ECR private repository for an Amazon Lightsail container service</a> in the <i>Amazon Lightsail Developer Guide</i>.</p>",
			"routing": {
				"send": {
					"property": "privateRegistryAccess",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Container Service"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Container Service"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateDistribution",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateDistribution",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Distribution",
					"value": "Lightsail_20161128.UpdateDistribution"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the distribution to update.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution"
					]
				}
			}
		},
		{
			"displayName": "Origin",
			"name": "origin",
			"type": "json",
			"default": "{\n  \"regionName\": {},\n  \"protocolPolicy\": {}\n}",
			"description": "<p>An object that describes the origin resource for the distribution, such as a Lightsail instance, bucket, or load balancer.</p> <p>The distribution pulls, caches, and serves content from the origin.</p>",
			"routing": {
				"send": {
					"property": "origin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution"
					]
				}
			}
		},
		{
			"displayName": "Default Cache Behavior",
			"name": "defaultCacheBehavior",
			"type": "json",
			"default": "{}",
			"description": "An object that describes the default cache behavior for the distribution.",
			"routing": {
				"send": {
					"property": "defaultCacheBehavior",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution"
					]
				}
			}
		},
		{
			"displayName": "Cache Behavior Settings",
			"name": "cacheBehaviorSettings",
			"type": "json",
			"default": "{\n  \"minimumTTL\": {},\n  \"maximumTTL\": {},\n  \"allowedHTTPMethods\": {},\n  \"cachedHTTPMethods\": {},\n  \"forwardedCookies\": {},\n  \"forwardedHeaders\": {},\n  \"forwardedQueryStrings\": {}\n}",
			"description": "<p>An object that describes the cache behavior settings for the distribution.</p> <note> <p>The <code>cacheBehaviorSettings</code> specified in your <code>UpdateDistributionRequest</code> will replace your distribution's existing settings.</p> </note>",
			"routing": {
				"send": {
					"property": "cacheBehaviorSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution"
					]
				}
			}
		},
		{
			"displayName": "Cache Behaviors",
			"name": "cacheBehaviors",
			"type": "json",
			"default": "[\n  {\n    \"behavior\": {}\n  }\n]",
			"description": "An array of objects that describe the per-path cache behavior for the distribution.",
			"routing": {
				"send": {
					"property": "cacheBehaviors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution"
					]
				}
			}
		},
		{
			"displayName": "Is Enabled",
			"name": "isEnabled",
			"type": "boolean",
			"default": true,
			"description": "Indicates whether to enable the distribution.",
			"routing": {
				"send": {
					"property": "isEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateDistributionBundle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution Bundle"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateDistributionBundle",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Distribution Bundle",
					"value": "Lightsail_20161128.UpdateDistributionBundle"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution Bundle"
					]
				}
			}
		},
		{
			"displayName": "Distribution Name",
			"name": "distributionName",
			"type": "string",
			"default": "",
			"description": "<p>The name of the distribution for which to update the bundle.</p> <p>Use the <code>GetDistributions</code> action to get a list of distribution names that you can specify.</p>",
			"routing": {
				"send": {
					"property": "distributionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution Bundle"
					]
				}
			}
		},
		{
			"displayName": "Bundle ID",
			"name": "bundleId",
			"type": "string",
			"default": "",
			"description": "<p>The bundle ID of the new bundle to apply to your distribution.</p> <p>Use the <code>GetDistributionBundles</code> action to get a list of distribution bundle IDs that you can specify.</p>",
			"routing": {
				"send": {
					"property": "bundleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution Bundle"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Distribution Bundle"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateDomainEntry",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Entry"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateDomainEntry",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Domain Entry",
					"value": "Lightsail_20161128.UpdateDomainEntry"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Entry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "domainName",
			"type": "string",
			"default": "",
			"description": "The name of the domain recordset to update.",
			"routing": {
				"send": {
					"property": "domainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Entry"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Entry",
			"name": "domainEntry",
			"type": "json",
			"default": "{\n  \"name\": {},\n  \"target\": {},\n  \"isAlias\": {},\n  \"type\": {},\n  \"options\": {}\n}",
			"description": "An array of key-value pairs containing information about the domain entry.",
			"routing": {
				"send": {
					"property": "domainEntry",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Entry"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Domain Entry"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Metadata Options"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateInstanceMetadataOptions",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Instance Metadata Options",
					"value": "Lightsail_20161128.UpdateInstanceMetadataOptions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Metadata Options"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Name",
			"name": "instanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance for which to update metadata parameters.",
			"routing": {
				"send": {
					"property": "instanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Metadata Options"
					]
				}
			}
		},
		{
			"displayName": "HTTP Tokens",
			"name": "httpTokens",
			"type": "options",
			"default": "optional",
			"description": "<p>The state of token usage for your instance metadata requests. If the parameter is not specified in the request, the default state is <code>optional</code>.</p> <p>If the state is <code>optional</code>, you can choose whether to retrieve instance metadata with a signed token header on your request. If you retrieve the IAM role credentials without a token, the version 1.0 role credentials are returned. If you retrieve the IAM role credentials by using a valid signed token, the version 2.0 role credentials are returned.</p> <p>If the state is <code>required</code>, you must send a signed token header with all instance metadata retrieval requests. In this state, retrieving the IAM role credential always returns the version 2.0 credentials. The version 1.0 credentials are not available.</p>",
			"options": [
				{
					"name": "Optional",
					"value": "optional"
				},
				{
					"name": "Required",
					"value": "required"
				}
			],
			"routing": {
				"send": {
					"property": "httpTokens",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Metadata Options"
					]
				}
			}
		},
		{
			"displayName": "HTTP Endpoint",
			"name": "httpEndpoint",
			"type": "options",
			"default": "disabled",
			"description": "<p>Enables or disables the HTTP metadata endpoint on your instances. If this parameter is not specified, the existing state is maintained.</p> <p>If you specify a value of <code>disabled</code>, you cannot access your instance metadata.</p>",
			"options": [
				{
					"name": "Disabled",
					"value": "disabled"
				},
				{
					"name": "Enabled",
					"value": "enabled"
				}
			],
			"routing": {
				"send": {
					"property": "httpEndpoint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Metadata Options"
					]
				}
			}
		},
		{
			"displayName": "HTTP Put Response Hop Limit",
			"name": "httpPutResponseHopLimit",
			"type": "number",
			"default": 0,
			"description": "The desired HTTP PUT response hop limit for instance metadata requests. A larger number means that the instance metadata requests can travel farther. If no parameter is specified, the existing state is maintained.",
			"routing": {
				"send": {
					"property": "httpPutResponseHopLimit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Metadata Options"
					]
				}
			}
		},
		{
			"displayName": "HTTP Protocol Ipv 6",
			"name": "httpProtocolIpv6",
			"type": "options",
			"default": "disabled",
			"description": "<p>Enables or disables the IPv6 endpoint for the instance metadata service. This setting applies only when the HTTP metadata endpoint is enabled.</p> <note> <p>This parameter is available only for instances in the Europe (Stockholm) Amazon Web Services Region (<code>eu-north-1</code>).</p> </note>",
			"options": [
				{
					"name": "Disabled",
					"value": "disabled"
				},
				{
					"name": "Enabled",
					"value": "enabled"
				}
			],
			"routing": {
				"send": {
					"property": "httpProtocolIpv6",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Metadata Options"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Metadata Options"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Load Balancer Attribute"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateLoadBalancerAttribute",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Load Balancer Attribute",
					"value": "Lightsail_20161128.UpdateLoadBalancerAttribute"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Load Balancer Attribute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Load Balancer Name",
			"name": "loadBalancerName",
			"type": "string",
			"default": "",
			"description": "The name of the load balancer that you want to modify (e.g., <code>my-load-balancer</code>.",
			"routing": {
				"send": {
					"property": "loadBalancerName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Load Balancer Attribute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Attribute Name",
			"name": "attributeName",
			"type": "options",
			"default": "HealthCheckPath",
			"description": "The name of the attribute you want to update.",
			"options": [
				{
					"name": "Health Check Path",
					"value": "HealthCheckPath"
				},
				{
					"name": "Session Stickiness Enabled",
					"value": "SessionStickinessEnabled"
				},
				{
					"name": "Session Stickiness LB Cookie Duration Seconds",
					"value": "SessionStickiness_LB_CookieDurationSeconds"
				},
				{
					"name": "HTTPS Redirection Enabled",
					"value": "HttpsRedirectionEnabled"
				},
				{
					"name": "TLS Policy Name",
					"value": "TlsPolicyName"
				}
			],
			"routing": {
				"send": {
					"property": "attributeName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Load Balancer Attribute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Attribute Value",
			"name": "attributeValue",
			"type": "string",
			"default": "",
			"description": "<p>The value that you want to specify for the attribute name.</p> <p>The following values are supported depending on what you specify for the <code>attributeName</code> request parameter:</p> <ul> <li> <p>If you specify <code>HealthCheckPath</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the path to ping on the target (for example, <code>/weather/us/wa/seattle</code>).</p> </li> <li> <p>If you specify <code>SessionStickinessEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate session stickiness or <code>false</code> to deactivate session stickiness.</p> </li> <li> <p>If you specify <code>SessionStickiness_LB_CookieDurationSeconds</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be an interger that represents the cookie duration in seconds.</p> </li> <li> <p>If you specify <code>HttpsRedirectionEnabled</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be <code>true</code> to activate HTTP to HTTPS redirection or <code>false</code> to deactivate HTTP to HTTPS redirection.</p> </li> <li> <p>If you specify <code>TlsPolicyName</code> for the <code>attributeName</code> request parameter, then the <code>attributeValue</code> request parameter must be the name of the TLS policy.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_GetLoadBalancerTlsPolicies.html\">GetLoadBalancerTlsPolicies</a> action to get a list of TLS policy names that you can specify.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "attributeValue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Load Balancer Attribute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Load Balancer Attribute"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateRelationalDatabase",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Relational Database",
					"value": "Lightsail_20161128.UpdateRelationalDatabase"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your Lightsail database resource to update.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Master User Password",
			"name": "masterUserPassword",
			"type": "string",
			"default": "",
			"description": "<p>The password for the master user. The password can include any printable ASCII character except \"/\", \"\"\", or \"@\".</p> <p>My<b>SQL</b> </p> <p>Constraints: Must contain from 8 to 41 characters.</p> <p> <b>PostgreSQL</b> </p> <p>Constraints: Must contain from 8 to 128 characters.</p>",
			"routing": {
				"send": {
					"property": "masterUserPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Rotate Master User Password",
			"name": "rotateMasterUserPassword",
			"type": "boolean",
			"default": true,
			"description": "<p>When <code>true</code>, the master user password is changed to a new strong password generated by Lightsail.</p> <p>Use the <code>get relational database master user password</code> operation to get the new password.</p>",
			"routing": {
				"send": {
					"property": "rotateMasterUserPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Preferred Backup Window",
			"name": "preferredBackupWindow",
			"type": "string",
			"default": "",
			"description": "<p>The daily time range during which automated backups are created for your database if automated backups are enabled.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>hh24:mi-hh24:mi</code> format.</p> <p>Example: <code>16:00-16:30</code> </p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Must not conflict with the preferred maintenance window.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "preferredBackupWindow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Preferred Maintenance Window",
			"name": "preferredMaintenanceWindow",
			"type": "string",
			"default": "",
			"description": "<p>The weekly time range during which system maintenance can occur on your database.</p> <p>The default is a 30-minute window selected at random from an 8-hour block of time for each Amazon Web Services Region, occurring on a random day of the week.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the <code>ddd:hh24:mi-ddd:hh24:mi</code> format.</p> </li> <li> <p>Valid days: Mon, Tue, Wed, Thu, Fri, Sat, Sun.</p> </li> <li> <p>Must be at least 30 minutes.</p> </li> <li> <p>Specified in Coordinated Universal Time (UTC).</p> </li> <li> <p>Example: <code>Tue:17:00-Tue:17:30</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "preferredMaintenanceWindow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Enable Backup Retention",
			"name": "enableBackupRetention",
			"type": "boolean",
			"default": true,
			"description": "<p>When <code>true</code>, enables automated backup retention for your database.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>",
			"routing": {
				"send": {
					"property": "enableBackupRetention",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Disable Backup Retention",
			"name": "disableBackupRetention",
			"type": "boolean",
			"default": true,
			"description": "<p>When <code>true</code>, disables automated backup retention for your database.</p> <p>Disabling backup retention deletes all automated database backups. Before disabling this, you may want to create a snapshot of your database using the <code>create relational database snapshot</code> operation.</p> <p>Updates are applied during the next maintenance window because this can result in an outage.</p>",
			"routing": {
				"send": {
					"property": "disableBackupRetention",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Publicly Accessible",
			"name": "publiclyAccessible",
			"type": "boolean",
			"default": true,
			"description": "Specifies the accessibility options for your database. A value of <code>true</code> specifies a database that is available to resources outside of your Lightsail account. A value of <code>false</code> specifies a database that is available only to your Lightsail resources in the same region as your database.",
			"routing": {
				"send": {
					"property": "publiclyAccessible",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Apply Immediately",
			"name": "applyImmediately",
			"type": "boolean",
			"default": true,
			"description": "<p>When <code>true</code>, applies changes immediately. When <code>false</code>, applies changes during the preferred maintenance window. Some changes may cause an outage.</p> <p>Default: <code>false</code> </p>",
			"routing": {
				"send": {
					"property": "applyImmediately",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Ca Certificate Identifier",
			"name": "caCertificateIdentifier",
			"type": "string",
			"default": "",
			"description": "Indicates the certificate that needs to be associated with the database.",
			"routing": {
				"send": {
					"property": "caCertificateIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=Lightsail_20161128.UpdateRelationalDatabaseParameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database Parameters"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "Lightsail_20161128.UpdateRelationalDatabaseParameters",
			"type": "options",
			"options": [
				{
					"name": "Lightsail 20161128 Update Relational Database Parameters",
					"value": "Lightsail_20161128.UpdateRelationalDatabaseParameters"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database Parameters"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relational Database Name",
			"name": "relationalDatabaseName",
			"type": "string",
			"default": "",
			"description": "The name of your database for which to update parameters.",
			"routing": {
				"send": {
					"property": "relationalDatabaseName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database Parameters"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Parameters",
			"name": "parameters",
			"type": "json",
			"default": "[\n  {\n    \"applyMethod\": {},\n    \"applyType\": {},\n    \"dataType\": {},\n    \"description\": {},\n    \"isModifiable\": {},\n    \"parameterName\": {},\n    \"parameterValue\": {}\n  }\n]",
			"description": "The database parameters to update.",
			"routing": {
				"send": {
					"property": "parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database Parameters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Relational Database Parameters"
					]
				}
			}
		},
];
