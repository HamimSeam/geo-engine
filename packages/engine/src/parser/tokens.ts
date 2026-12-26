export type TokenKind =
  | 'number'
  | 'identifier'
  | 'leftParen'
  | 'rightParen'
  | 'leftBrace'
  | 'rightBrace'
  | 'underscore'
  | 'caret'
  | 'operator'
  | 'controlSeq'
  | 'comma'
  | 'eof';

export type Token = {
  kind: TokenKind;
  value: string;
};
