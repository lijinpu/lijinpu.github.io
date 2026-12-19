import HobbySection from '../components/HobbySection'
import Page from 'components/Page'
import { Tag } from 'components/Paper'

export default function PersonalPage() {
  return (
    <Page title="Personal" zh="兴趣爱好">
      <div className="not-prose space-y-12">
        <HobbySection
          imageSrc="/images/sax.jpg"
          alt="Saxophone"
          title="Saxophone"
          description={
            <>
              I&apos;m an amateur saxophonist. I joined the Tsinghua University Symphonic Band (a.k.a. THUMB) in the fall of 2017, where I served as principal saxophonist and band captain. I&apos;ve played soprano, alto, and tenor saxophones. Here are selected videos:
              <Tag href="https://www.bilibili.com/video/BV1Yi421a7Bf/?share_source=copy_web&vd_source=f5ee8f5dc44e7aea34bcad01103f4f66">
                Video 1
              </Tag>
              <Tag href="https://www.bilibili.com/video/BV1WV411x7Vf/?p=6&share_source=copy_web&vd_source=f5ee8f5dc44e7aea34bcad01103f4f66">
                Video 2
              </Tag>
            </>
          }
        />
        <HobbySection
          imageSrc="/images/go.jpg"
          alt="Go"
          title="Go (Weiqi)"
          description={
            <>
              I learned Go when I was seven and have been playing on and off ever since. I&apos;m an amateur 5-dan, though these days I play mostly for fun. If you play too, at any level, I&apos;d love to have a game.
            </>
          }
        />
      </div>
    </Page>
  )
}
