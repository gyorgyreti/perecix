#include <CoreText/CoreText.h>
#include <stdio.h>
static double dx;
static void ap(void*u,const CGPathElement*e){ const CGPoint*q=e->points; int k=0; char c='Z';
 switch(e->type){case kCGPathElementMoveToPoint:c='M';k=1;break;case kCGPathElementAddLineToPoint:c='L';k=1;break;case kCGPathElementAddQuadCurveToPoint:c='Q';k=2;break;case kCGPathElementAddCurveToPoint:c='C';k=3;break;default:break;}
 putchar(c); for(int i=0;i<k;i++) printf("%s%.2f %.2f",i?" ":"",q[i].x+dx,-q[i].y); }
int main(){ CTFontRef f=CTFontCreateWithName(CFSTR("AvenirNext-DemiBold"),92,NULL); char b[99]; CFStringGetCString(CTFontCopyPostScriptName(f),b,99,kCFStringEncodingUTF8); fprintf(stderr,"%s\n",b);
 double kv=-2; CFNumberRef kn=CFNumberCreate(NULL,kCFNumberDoubleType,&kv); const void*ks[]={kCTFontAttributeName,kCTKernAttributeName},*vs[]={f,kn};
 CFDictionaryRef d=CFDictionaryCreate(NULL,ks,vs,2,&kCFTypeDictionaryKeyCallBacks,&kCFTypeDictionaryValueCallBacks);
 CTLineRef l=CTLineCreateWithAttributedString(CFAttributedStringCreate(NULL,CFSTR("perecix"),d)); CFArrayRef rs=CTLineGetGlyphRuns(l);
 for(CFIndex r=0;r<CFArrayGetCount(rs);r++){ CTRunRef R=CFArrayGetValueAtIndex(rs,r); CFIndex n=CTRunGetGlyphCount(R); CGGlyph g[32]; CGPoint p[32]; CTRunGetGlyphs(R,CFRangeMake(0,0),g); CTRunGetPositions(R,CFRangeMake(0,0),p);
  for(CFIndex i=0;i<n;i++){ dx=p[i].x; fprintf(stderr,"%.2f ",dx); CGPathApply(CTFontCreatePathForGlyph(f,g[i],NULL),NULL,ap);} } return 0; }
