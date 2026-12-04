export interface TestimonialItemData {
	quote: string;
	author: string;
	avatar: string;
}

export interface ReviewBadge {
	src: string;
	alt: string;
	url: string;
}

export const testimonialsHeader = {
	title: 'What Our Clients Say',
	subtitle:
		"Client feedback matters to us. It helps us understand what's working, where we can improve, and how we can continue delivering better digital solutions. We believe real experiences speak louder than claims.",
};

export const testimonialsItems: TestimonialItemData[] = [
	{
		quote:
			'KrishaWeb delivered a site that met all our expectations. Their friendly attitude and speedy work stood out, even while working remotely under tight deadlines. They accommodated our needs seamlessly, making the entire engagement a success.',
		author: 'Peyton',
		avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
	},
	{
		quote:
			'The team at KrishaWeb brought clarity and technical depth to our platform rebuild. Every milestone was delivered on time with clean documentation and zero surprises at launch.',
		author: 'Marcus Chen',
		avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
	},
	{
		quote:
			'Working with KrishaWeb felt like having an in-house engineering partner. They helped us modernize our legacy workflows with AI and improved our site speed dramatically.',
		author: 'Elena Rostova',
		avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
	},
];

export const reviewBadges: ReviewBadge[] = [
	{ src: '/Clutch.svg', alt: 'Reviewed on Clutch - 56 Reviews', url: 'https://www.goodfirms.co/company/krishaweb' },
	{ src: '/Google-Reviews-1-1.svg', alt: 'Google Reviews - 4.9 Stars, 92 Reviews', url: 'https://www.google.com/search?q=krishaweb+reviews&ei=uMl-ZONnu7Cx4w-iy4iIBQ&oq=krishaweb+rev&gs_lcp=Cgxnd3Mtd2l6LXNlcnAQAxgAMgUIABCABDICCCY6CggAEEcQ1gQQsAM6CggAEIoFELADEEM6CAgAEIoFEJECOhEILhCDARDHARCxAxDRAxCABDoLCAAQgAQQsQMQgwE6CAguEIAEELEDOgsILhCKBRCxAxCDAToLCC4QgAQQsQMQgwE6BwguEIoFEEM6CAguEIoFEJECOgsIABCKBRCxAxCRAjoHCAAQigUQQzoOCC4QgAQQsQMQxwEQ0QM6FQguEIoFEEMQlwUQ3AQQ3gQQ3wQYAToKCC4QigUQsQMQQzoNCC4QigUQxwEQ0QMQQzoWCC4QigUQkQIQlwUQ3AQQ3gQQ4AQYAToZCC4QgAQQsQMQgwEQlwUQ3AQQ3gQQ3wQYAToICAAQgAQQsQM6CQgAEIoFEAoQQzoKCC4QigUQ1AIQQzoLCC4QgAQQxwEQrwE6DgguEIAEELEDEIMBENQCOg0IABCABBCxAxCDARAKOhkILhCABBDHARCvARCXBRDcBBDeBBDgBBgBOhwILhCABBCxAxCDARDUAhCXBRDcBBDeBBDfBBgBOgsILhCvARDHARCABDoFCC4QgAQ6BwgAEIAEEAo6GQguEK8BEMcBEIAEEJcFENwEEN4EEOAEGAE6BAgAEB46BggAEB4QDzoFCCEQoAFKBAhBGABQnd2oAliT9qgCYKr7qAJoIHABeACAAf8BiAH0EJIBBjAuMTMuMZgBAKABAcABAcgBCdoBBggBEAEYFA&sclient=gws-wiz-serp#lrd=0x395e84f7c8824d8b:0x8fffe3d6c166ffd,1,,,' },
	{ src: '/Good-Firms-1-1.svg', alt: 'GoodFirms - 5.0, 23 Reviews', url: 'https://clutch.co/profile/krishaweb#reviews' },
];
