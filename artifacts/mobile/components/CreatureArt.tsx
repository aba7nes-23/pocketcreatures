import React from 'react';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

interface CreatureArtProps {
  stage?: number;
  alternate?: boolean;
  size?: number;
  colors: {
    creatureBody: string;
    creatureInk: string;
    creatureAccent: string;
    creatureAlt: string;
    glow: string;
    surfaceRaised: string;
  };
}

export function CreatureArt({
  stage = 0,
  alternate = false,
  size = 220,
  colors,
}: CreatureArtProps) {
  const body = alternate ? colors.creatureAlt : colors.creatureBody;
  const accent = alternate ? colors.warning : colors.creatureAccent;
  const ink = colors.creatureInk;
  const grown = stage >= 1;
  const wings = stage >= 2;

  return (
    <Svg width={size} height={size} viewBox="0 0 220 220" accessibilityLabel="Original pixel creature">
      <Circle cx="110" cy="110" r="95" fill={colors.surfaceRaised} />
      <Circle cx="110" cy="110" r="78" fill={colors.glow} opacity={0.11} />
      <Path d="M33 158h22v12H33zm132 0h22v12h-22zM48 42h13v13H48zm111 0h13v13h-13z" fill={colors.glow} opacity={0.55} />
      <Ellipse cx="110" cy="177" rx="60" ry="9" fill={ink} opacity={0.28} />

      {wings ? (
        <>
          <Path d="M65 119 32 88l8 44-17 21 44-8zm90 0 33-31-8 44 17 21-44-8z" fill={accent} />
          <Path d="m43 98 25 22-20 14zm134 0-25 22 20 14z" fill={colors.warning} opacity={0.8} />
        </>
      ) : null}

      <Path
        d={grown
          ? 'M77 61 61 29l30 20 19-8 20 8 29-20-10 39 13 24v43l-13 26H72l-16-26V92z'
          : 'M78 68 62 40l30 16 18-8 18 8 30-16-12 35 11 22v36l-15 23H77l-15-23V93z'}
        fill={body}
        stroke={ink}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <Path d="m72 57 14-7 5 17-13 4zm76 0-14-7-5 17 13 4z" fill={accent} />
      {grown ? (
        <Path d="M90 155v13m20-13v15m20-15v13" stroke={ink} strokeWidth="8" strokeLinecap="square" />
      ) : null}
      <Rect x="78" y="93" width="24" height="28" rx="8" fill={ink} />
      <Rect x="118" y="93" width="24" height="28" rx="8" fill={ink} />
      <Circle cx="90" cy="102" r="5" fill="#f4fffd" />
      <Circle cx="130" cy="102" r="5" fill="#f4fffd" />
      <Path d="M99 132h22l-11 10z" fill={accent} stroke={ink} strokeWidth="4" strokeLinejoin="round" />
      <Path d="M105 142v6m10-6v6" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      <Circle cx="110" cy="72" r="8" fill={colors.warning} stroke={ink} strokeWidth="4" />
    </Svg>
  );
}
