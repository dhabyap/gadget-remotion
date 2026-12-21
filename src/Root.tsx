import {Composition, Still} from 'remotion';
import {FPS} from './brand';
import {Opening3D} from './compositions/Opening3D';
import {Intro} from './compositions/Intro';
import {Outro} from './compositions/Outro';
import {LowerThird} from './compositions/LowerThird';
import {ShortSpek} from './compositions/ShortSpek';
import {Thumbnail} from './compositions/Thumbnail';

export const Root = () => (
  <>
    <Composition id="Opening3D" component={Opening3D} durationInFrames={10 * FPS} fps={FPS} width={1920} height={1080} />
    <Composition id="Intro" component={Intro} durationInFrames={4 * FPS} fps={FPS} width={1920} height={1080} />
    <Composition id="Outro" component={Outro} durationInFrames={15 * FPS} fps={FPS} width={1920} height={1080} />
    <Composition
      id="LowerThird"
      component={LowerThird}
      durationInFrames={5 * FPS}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{title: 'Nama HP di sini', subtitle: 'Harga mulai Rp x jutaan'}}
    />
    <Composition
      id="ShortSpek"
      component={ShortSpek}
      durationInFrames={10 * FPS}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{
        product: 'Nama HP',
        specs: ['Layar: isi di sini', 'Chipset: isi di sini', 'Kamera: isi di sini', 'Baterai: isi di sini'],
        price: 'Rp x.xxx.xxx',
        image: '',
      }}
    />
    <Still
      id="Thumbnail"
      component={Thumbnail}
      width={1280}
      height={720}
      defaultProps={{headline: 'WORTH IT?', sub: 'Review jujur', image: ''}}
    />
  </>
);
