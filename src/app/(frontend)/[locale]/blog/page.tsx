import { BlogList, blogMetadata } from '@/components/BlogList'

export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  return blogMetadata((await params).locale, 1)
}

export default async function Blog({ params }: Props) {
  return <BlogList locale={(await params).locale} page={1} />
}
