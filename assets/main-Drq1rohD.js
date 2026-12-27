const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./outro-Dc1WEGnD.js","./three.core-C9igrU2g.js","./people-CJNBLTvm.js","./rolldown-runtime-P3Pd_6ND.js","./plane-DOKS3mk8.js"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{a as t,c as n,d as r,i,l as a,o,r as s,t as c,u as l}from"./kit-BrrAOEo8.js";import{a as u,i as d,n as f,o as p,r as m,t as h}from"./index-D-0xxccZ.js";import{A as g,B as _,C as v,D as y,E as b,F as x,G as S,H as C,I as w,K as T,L as E,M as D,N as O,O as k,P as A,R as j,U as ee,V as M,W as te,_ as ne,a as N,b as re,c as ie,d as ae,f as oe,g as se,h as ce,i as le,j as P,k as F,l as ue,m as de,q as fe,r as pe,s as me,t as he,u as ge,v as _e,z as ve}from"./plane-DOKS3mk8.js";import{$ as ye,$n as I,A as be,B as xe,Bn as Se,C as Ce,Cn as L,Ct as we,D as Te,Dn as Ee,Dt as R,E as et,En as tt,F as nt,H as z,I as B,In as rt,J as it,Jn as at,K as ot,Kn as st,L as ct,Ln as lt,M as ut,Mn as dt,Mt as ft,N as pt,Nn as mt,Nt as ht,O as gt,P as _t,Pn as vt,Qn as yt,R as bt,Rn as xt,S as St,Sn as Ct,St as wt,T as Tt,Tn as Et,Tt as en,U as tn,Un as nn,Vn as rn,W as an,Wn as on,X as sn,Xn as cn,Y as ln,Yn as un,Z as dn,Zn as fn,_ as pn,_n as mn,_t as hn,a as gn,ar as _n,at as vn,b as yn,bt as bn,cr as xn,ct as Sn,d as Cn,dn as wn,dr as Tn,dt as En,er,et as tr,f as nr,fn as rr,fr as ir,ft as ar,g as or,gn as sr,gt as cr,h as lr,hn as ur,hr as dr,ht as fr,i as pr,ir as mr,it as hr,j as gr,jn as _r,k as vr,l as yr,ln as br,lr as xr,lt as Sr,m as V,mn as Cr,mr as wr,mt as Tr,n as Er,nr as ei,nt as ti,o as ni,or as ri,ot as ii,p as ai,pn as oi,pr as si,pt as ci,rr as li,rt as ui,s as di,sr as fi,st as H,tr as pi,tt as mi,u as hi,un as gi,ur as _i,ut as vi,v as yi,vt as bi,w as xi,wn as Si,wt as Ci,xt as wi,y as Ti,yt as Ei,z as ea,zn as ta}from"./three.core-C9igrU2g.js";import{c as na,i as ra,n as ia,o as aa,r as oa,s as sa,t as ca}from"./airfield-CUerWTfh.js";import{t as la}from"./windows-C7981mQy.js";import{Audio as ua}from"./audio-CMgDpv_Q.js";import{A as da,C as fa,T as pa,g as ma,j as ha,k as ga,p as _a,w as va}from"./people-CJNBLTvm.js";function ya(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ba(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var xa={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Sa=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ti(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new gn(5,5,5),i=new Et({name:`CubemapFromEquirect`,uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=tr),new pn(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ca=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pn(1,10,null),this._boxMesh=new H(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=eo(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ea(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eo(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ea(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wa(e,t,n){return new Sa(e,{minFilter:mi,generateMipmaps:t,type:tn,colorSpace:ui,depthBuffer:n})}function Ta(e,t,n){return new Et({name:e,uniforms:t,vertexShader:xa.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ea(e){return Ta(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function eo(e){return Ta(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var to=256,no=256,ro=512,io=class{constructor(e){this._cubeMapGenerator=new Ca(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(xn(6/i),16),to),o=Math.min(2*a,no),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wa(a,!1,!1),n.texture.minFilter=tr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ao());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xn(n),no),ro);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ao(){return Ta(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var U={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},oo={basic:{uniforms:ir([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:xa.meshbasic_vert,fragmentShader:xa.meshbasic_frag},lambert:{uniforms:ir([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:xa.meshlambert_vert,fragmentShader:xa.meshlambert_frag},phong:{uniforms:ir([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xa.meshphong_vert,fragmentShader:xa.meshphong_frag},standard:{uniforms:ir([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xa.meshphysical_vert,fragmentShader:xa.meshphysical_frag},toon:{uniforms:ir([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new V(0)}}]),vertexShader:xa.meshtoon_vert,fragmentShader:xa.meshtoon_frag},matcap:{uniforms:ir([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:xa.meshmatcap_vert,fragmentShader:xa.meshmatcap_frag},points:{uniforms:ir([U.points,U.fog]),vertexShader:xa.points_vert,fragmentShader:xa.points_frag},dashed:{uniforms:ir([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xa.linedashed_vert,fragmentShader:xa.linedashed_frag},depth:{uniforms:ir([U.common,U.displacementmap]),vertexShader:xa.depth_vert,fragmentShader:xa.depth_frag},normal:{uniforms:ir([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:xa.meshnormal_vert,fragmentShader:xa.meshnormal_frag},sprite:{uniforms:ir([U.sprite,U.fog]),vertexShader:xa.sprite_vert,fragmentShader:xa.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xa.background_vert,fragmentShader:xa.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:xa.backgroundCube_vert,fragmentShader:xa.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xa.cube_vert,fragmentShader:xa.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xa.equirect_vert,fragmentShader:xa.equirect_frag},distance:{uniforms:ir([U.common,U.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xa.distance_vert,fragmentShader:xa.distance_frag},shadow:{uniforms:ir([U.lights,U.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:xa.shadow_vert,fragmentShader:xa.shadow_frag}};oo.physical={uniforms:ir([oo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:xa.meshphysical_vert,fragmentShader:xa.meshphysical_frag};var so={r:0,b:0,g:0},co=new ii,lo=new vn;lo.set(-1,0,0,0,1,0,0,0,1);function uo(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new io(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(so,_i(e)),n.buffers.color.setClear(so.r,so.g,so.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new gn(1,1,1),new Et({name:`BackgroundCubeMaterial`,uniforms:mr(oo.backgroundCube.uniforms),vertexShader:oo.backgroundCube.vertexShader,fragmentShader:oo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(co.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lo),l.material.toneMapped=lr.getTransfer(i.colorSpace)!==L,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new wt(2,2),new Et({name:`BackgroundMaterial`,uniforms:mr(oo.background.uniforms),vertexShader:oo.background.vertexShader,fragmentShader:oo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=lr.getTransfer(i.colorSpace)!==L,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function fo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function po(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function mo(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(wr(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&wr(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&wr(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ho(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wi,s=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var go=256,_o=3,vo=20,yo=256,bo=16,xo=3,So=new I,Co=new V,wo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ca(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=So}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Co));let h=new pn(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(go,xn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?go:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wa(e,!1,!1),n=Math.log2(e)-_o;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wa(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=To(),this._integrationMaterial=Eo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xo)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=es());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function To(){return Ta(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Eo(){return Ta(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bo}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function es(){return Ta(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ts(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sa(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new wo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ns(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?rn:Se)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function is(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function as(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:fi(`WebGLInfo: Unknown draw mode:`,r)}}}}function os(e,t,n){let r=new WeakMap,i=new er;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Tt(h,p,m,u);g.type=ct,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new yt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ss(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var cs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ls(e,t,n,r,i,a){let o=new ei(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new di;u.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new B([0,2,0,0,2,0],2));let d=new wn({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new bi(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ei(t,n,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new ei(t,n,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vr(t,n),a===!0&&(l.format=gt,l.type=st)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},lr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=cs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var us=new rt,ds=new vr(1,1),fs=new yi(1),ps=new Tt,ms=new xi,hs=new Ti,gs=[],_s=[],vs=new Float32Array(16),ys=new Float32Array(9),bs=new Float32Array(4);function xs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gs[i];if(a===void 0&&(a=new Float32Array(i),gs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ss(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Cs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ws(e,t){let n=_s[t];n===void 0&&(n=new Int32Array(t),_s[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ts(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ss(n,t))return;e.uniform2fv(this.addr,t),Cs(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ss(n,t))return;e.uniform3fv(this.addr,t),Cs(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ss(n,t))return;e.uniform4fv(this.addr,t),Cs(n,t)}}function nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ss(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Cs(n,t)}else{if(Ss(n,r))return;bs.set(r),e.uniformMatrix2fv(this.addr,!1,bs),Cs(n,r)}}function rc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ss(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Cs(n,t)}else{if(Ss(n,r))return;ys.set(r),e.uniformMatrix3fv(this.addr,!1,ys),Cs(n,r)}}function ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ss(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Cs(n,t)}else{if(Ss(n,r))return;vs.set(r),e.uniformMatrix4fv(this.addr,!1,vs),Cs(n,r)}}function ac(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ss(n,t))return;e.uniform2iv(this.addr,t),Cs(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ss(n,t))return;e.uniform3iv(this.addr,t),Cs(n,t)}}function cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ss(n,t))return;e.uniform4iv(this.addr,t),Cs(n,t)}}function lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ss(n,t))return;e.uniform2uiv(this.addr,t),Cs(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ss(n,t))return;e.uniform3uiv(this.addr,t),Cs(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ss(n,t))return;e.uniform4uiv(this.addr,t),Cs(n,t)}}function pc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function mc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?pc(ds):us,n.setTexture2D(t||a,i)}function hc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ms,i)}function gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?pc(fs):hs,n.setTextureCube(t||a,i)}function _c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ps,i)}function vc(e){switch(e){case 5126:return Ts;case 35664:return Es;case 35665:return ec;case 35666:return tc;case 35674:return nc;case 35675:return rc;case 35676:return ic;case 5124:case 35670:return ac;case 35667:case 35671:return oc;case 35668:case 35672:return sc;case 35669:case 35673:return cc;case 5125:return lc;case 36294:return uc;case 36295:return dc;case 36296:return fc;case 35678:case 36198:case 36298:case 36306:case 35682:return mc;case 35679:case 36299:case 36307:return hc;case 35680:case 36300:case 36308:case 36293:return gc;case 36289:case 36303:case 36311:case 36292:return _c}}function yc(e,t){e.uniform1fv(this.addr,t)}function bc(e,t){let n=xs(t,this.size,2);e.uniform2fv(this.addr,n)}function xc(e,t){let n=xs(t,this.size,3);e.uniform3fv(this.addr,n)}function Sc(e,t){let n=xs(t,this.size,4);e.uniform4fv(this.addr,n)}function Cc(e,t){let n=xs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function wc(e,t){let n=xs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Tc(e,t){let n=xs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ec(e,t){e.uniform1iv(this.addr,t)}function el(e,t){e.uniform2iv(this.addr,t)}function tl(e,t){e.uniform3iv(this.addr,t)}function nl(e,t){e.uniform4iv(this.addr,t)}function rl(e,t){e.uniform1uiv(this.addr,t)}function il(e,t){e.uniform2uiv(this.addr,t)}function al(e,t){e.uniform3uiv(this.addr,t)}function ol(e,t){e.uniform4uiv(this.addr,t)}function sl(e,t,n){let r=this.cache,i=t.length,a=ws(n,i),o;Ss(r,a)||(e.uniform1iv(this.addr,a),Cs(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?pc(ds):us;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function cl(e,t,n){let r=this.cache,i=t.length,a=ws(n,i);Ss(r,a)||(e.uniform1iv(this.addr,a),Cs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ms,a[e])}function ll(e,t,n){let r=this.cache,i=t.length,a=ws(n,i),o;Ss(r,a)||(e.uniform1iv(this.addr,a),Cs(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?pc(fs):hs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ul(e,t,n){let r=this.cache,i=t.length,a=ws(n,i);Ss(r,a)||(e.uniform1iv(this.addr,a),Cs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ps,a[e])}function dl(e){switch(e){case 5126:return yc;case 35664:return bc;case 35665:return xc;case 35666:return Sc;case 35674:return Cc;case 35675:return wc;case 35676:return Tc;case 5124:case 35670:return Ec;case 35667:case 35671:return el;case 35668:case 35672:return tl;case 35669:case 35673:return nl;case 5125:return rl;case 36294:return il;case 36295:return al;case 36296:return ol;case 35678:case 36198:case 36298:case 36306:case 35682:return sl;case 35679:case 36299:case 36307:return cl;case 35680:case 36300:case 36308:case 36293:return ll;case 36289:case 36303:case 36311:case 36292:return ul}}var fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vc(t.type)}},pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dl(t.type)}},ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},hl=/(\w+)(\])?(\[|\.)?/g;function gl(e,t){e.seq.push(t),e.map[t.id]=t}function _l(e,t,n){let r=e.name,i=r.length;for(hl.lastIndex=0;;){let a=hl.exec(r),o=hl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gl(n,l===void 0?new fl(s,e,t):new pl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ml(s),gl(n,e)),n=e}}}var vl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_l(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function yl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var bl=37297,xl=0;function Sl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Cl=new vn;function wl(e){lr._getMatrix(Cl,lr.workingColorSpace,e);let t=`mat3( ${Cl.elements.map(e=>e.toFixed(4))} )`;switch(lr.getTransfer(e)){case hr:return[t,`LinearTransferOETF`];case L:return[t,`sRGBTransferOETF`];default:return wr(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Tl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Sl(e.getShaderSource(t),r)}return i}var El={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},eu=new I;function tu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function nu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ru(e){return e!==``}function iu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function au(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ou=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(e){return e.replace(ou,cu)}function cu(e,t){let n=xa[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return su(n)}var lu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(e){return e.replace(lu,du)}function du(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function fu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var pu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},mu={302:`ENVMAP_MODE_REFRACTION`},hu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return pu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:mu[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:hu[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ru).join(`
`),p=tu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ru).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ru).join(`
`)).length>0&&(g+=`
`)):(h=[fu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ru).join(`
`),g=[fu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xa.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=El[t];return n===void 0?(wr(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xa.colorspace_pars_fragment,function(e,t){let n=wl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(lr.getLuminanceCoefficients(eu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${eu.x.toFixed(4)}, ${eu.y.toFixed(4)}, ${eu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ru).join(`
`)),o=su(o),o=iu(o,n),o=au(o,n),s=su(s),s=iu(s,n),s=au(s,n),o=uu(o),s=uu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=yl(i,i.VERTEX_SHADER,v),x=yl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Tl(i,b,`vertex`),n=Tl(i,x,`fragment`);fi(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):wr(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new vl(i,m),w=nu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,bl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _u=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=_u++,this.code=e,this.usedTimes=0}};function bu(e,t,n,r,i,a){let o=new ln,s=new vu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&wr(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=oo[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,P=!!i.emissiveMap,F=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,I=fe&&!!i.clearcoatMap,be=fe&&!!i.clearcoatNormalMap,xe=fe&&!!i.clearcoatRoughnessMap,Se=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,L=ge&&!!i.iridescenceThicknessMap,we=_e&&!!i.sheenColorMap,Te=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=ve&&!!i.transmissionMap,nt=ve&&!!i.thicknessMap,z=!!i.gradientMap,B=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:lr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?st.length-1:null,envMapSize:ie?st[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:P,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:F,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:I,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:pe,diffuseRoughnessMap:Se,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:L,sheen:_e,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:R,specularIntensityMap:et,transmission:ve,transmissionMap:tt,thicknessMap:nt,gradientMap:z,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:B,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:I&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:L&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:B&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||B),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&lr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&lr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=oo[t];n=nn.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new gu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function xu(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Su(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wu(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Su),r.length>1&&r.sort(t||Cu),i.length>1&&i.sort(t||Cu)}}}function Tu(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new wu,e.set(t,[i])):n>=r.length?(i=new wu,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Eu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new V};break;case`SpotLight`:n={position:new I,direction:new I,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function ed(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var td=0;function nd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function rd(e){let t=new Eu,n=ed(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new ii,o=new ii;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(nd);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=td++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function id(e){let t=new rd(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ad(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new id(e),t.set(n,[a])):r>=i.length?(a=new id(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var od=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cd=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ld=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],ud=new ii,dd=new I,fd=new I;function pd(e,t,n){let r=new ea,i=new yt,a=new yt,o=new er,s=new Sr,c=new vi,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:od,fragmentShader:sd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new di;m.setAttribute(`position`,new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new H(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(wr(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){wr(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){wr(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ei(i.x,i.y,{format:br,type:tn,minFilter:tr,magFilter:tr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vr(i.x,i.y,ct),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Tr,d.map.depthTexture.magFilter=Tr}else l.isPointLight?(d.map=new Sa(i.x),d.map.depthTexture=new yi(i.x,at)):(d.map=new ei(i.x,i.y),d.map.depthTexture=new vr(i.x,i.y,at)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Te,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=tr,d.map.depthTexture.magFilter=tr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Tr,d.map.depthTexture.magFilter=Tr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),dd.setFromMatrixPosition(l.matrixWorld),e.position.copy(dd),fd.copy(e.position),fd.add(cd[t]),e.up.copy(ld[t]),e.lookAt(fd),e.updateMatrixWorld(),n.makeTranslation(-dd.x,-dd.y,-dd.z),ud.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(ud,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ei(i.x,i.y,{format:br,type:tn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function md(e,t){let n=new function(){let t=!1,n=new er,r=null,i=new er(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=sr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new er().fromArray(ne),ie=new er().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),se(e.CULL_FACE),F(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function F(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:fi(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:fi(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:fi(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:fi(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:F,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?F(0):F(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){fi(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){fi(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){fi(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){fi(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){fi(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){fi(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){fi(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){fi(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){fi(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){fi(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function hd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ri(`canvas`)}function v(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),wr(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&wr(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];wr(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||wr(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?hr:lr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,wr(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)wr(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)wr(`WebGLRenderer: Texture marked for update but image is incomplete`);else{F(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[ur]:e.REPEAT,[ai]:e.CLAMP_TO_EDGE,[ci]:e.MIRRORED_REPEAT},ae={[Tr]:e.NEAREST,[cr]:e.NEAREST_MIPMAP_NEAREST,[fr]:e.NEAREST_MIPMAP_LINEAR,[tr]:e.LINEAR,[ti]:e.LINEAR_MIPMAP_NEAREST,[mi]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Tr,s=s!==1003&&s!==1006&&a.mipmaps.length>0?cr:Tr),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function P(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function F(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=lr.getPrimaries(lr.workingColorSpace),r=o.colorSpace===``?null:lr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ve(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===gt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&P(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=xr(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else wr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?wr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=xr(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ye(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ye(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=lr.getPrimaries(lr.workingColorSpace),r=o.colorSpace===``?null:lr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ve(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===gt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?wr(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(lr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&wr(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):fi(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&wr(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?F(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function gd(e,t){return{convert:function(n,r=``){let i,a=lr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var _d=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _t(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Et({vertexShader:_d,fragmentShader:vd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends pt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new yd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new yt,C=null,w=null,T=new bn;T.viewport=new er;let E=new bn;E.viewport=new er;let D=[T,E],O=new Er,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new li,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new li,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new li,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&wr(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&wr(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?gt:Te,a=_.stencil?st:at);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ei(d.textureWidth,d.textureHeight,{format:ft,type:on,depthTexture:new vr(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ei(f.framebufferWidth,f.framebufferHeight,{format:ft,type:on,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=R*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null,re=new ya;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new bn,o.layers.enable(n),o.viewport=new er,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new _t,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},xd=new ii,Sd=new vn;Sd.set(-1,0,0,0,1,0,0,0,1);function Cd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(xd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Sd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_i(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function wd(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?wr(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):wr(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Td=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ed=null;function ef(){return Ed===null&&(Ed=new et(Td,16,16,br,tn),Ed.name=`DFG_LUT`,Ed.minFilter=tr,Ed.magFilter=tr,Ed.wrapS=ai,Ed.wrapT=ai,Ed.generateMipmaps=!1,Ed.needsUpdate=!0),Ed}var tf=class{constructor(e={}){let{canvas:t=_n(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ht,gi,Cr]),g=new Set([on,at,fn,st,un,cn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ct;let j=0,ee=0,M=null,te=-1,ne=null,N=new er,re=new er,ie=null,ae=new V(0),oe=0,se=t.width,ce=t.height,le=1,P=null,F=null,ue=new er(0,0,se,ce),de=new er(0,0,se,ce),fe=!1,pe=new ea,me=new xe,he=!1,ge=!1,_e=new ii,ve=new I,ye=new er,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?le:1}let L=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,R,et,tt,nt,z,B,rt,it,ot,ct,lt,ut,dt,ft,pt,mt,gt,_t,vt,yt,bt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,wt,!1),t.addEventListener(`webglcontextrestored`,Tt,!1),t.addEventListener(`webglcontextcreationerror`,Et,!1),L===null){let t=`webgl2`;if((L=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}xt()}catch(e){throw t.removeEventListener(`webglcontextlost`,wt,!1),t.removeEventListener(`webglcontextrestored`,Tt,!1),t.removeEventListener(`webglcontextcreationerror`,Et,!1),fi(`WebGLRenderer: `+e.message),e}function xt(){Te=new ns(L),Te.init(),vt=new gd(L,Te),Ee=new mo(L,Te,e,vt),R=new md(L,Te),Ee.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),et=new as(L),tt=new xu,nt=new hd(L,Te,R,tt,Ee,vt,et),z=new ts(T),B=new ba(L),yt=new fo(L,B),rt=new rs(L,B,et,yt),it=new ss(L,rt,B,yt,et),mt=new os(L,Ee,nt),dt=new ho(tt),ot=new bu(T,z,Te,Ee,yt,dt),ct=new Cd(T,tt),lt=new Tu,ut=new ad(Te),pt=new uo(T,z,R,it,p,s),ft=new pd(T,it,Ee),bt=new wd(L,et,Ee,R),gt=new po(L,Te,et),_t=new is(L,Te,et),et.programs=ot.programs,T.capabilities=Ee,T.extensions=Te,T.properties=tt,T.renderLists=lt,T.shadowMap=ft,T.state=R,T.info=et}m!==1009&&(w=new ls(m,t.width,t.height,o,r,i));let St=new bd(T,L);this.xr=St,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){St.isPresenting?wr(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)fi(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){wr(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.viewport(N.copy(ue).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),R.scissor(re.copy(de).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){R.setScissorTest(fe=e)},this.setOpaqueSort=function(e){P=e},this.setTransparentSort=function(e){F=e},this.getClearColor=function(e){return e.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=pt.getClearColor(),r=pt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,wt,!1),t.removeEventListener(`webglcontextrestored`,Tt,!1),t.removeEventListener(`webglcontextcreationerror`,Et,!1),w!==null&&w.dispose(),pt.dispose(),lt.dispose(),ut.dispose(),nt.dispose(),tt.dispose(),z.dispose(),it.dispose(),rt.dispose(),yt.dispose(),bt.dispose(),ot.dispose(),St.dispose(),St.removeEventListener(`sessionstart`,an),St.removeEventListener(`sessionend`,sn),ln.stop()};function wt(e){e.preventDefault(),Tn(`WebGLRenderer: Context Lost.`),E=!0}function Tt(){Tn(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=ft.enabled,n=ft.autoUpdate,r=ft.needsUpdate,i=ft.type;xt(),et.autoReset=e,ft.enabled=t,ft.autoUpdate=n,ft.needsUpdate=r,ft.type=i}function Et(e){fi(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function en(e){let t=e.target;t.removeEventListener(`dispose`,en),function(e){(function(e){let t=tt.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ot.releaseShaderCache(e)})(e),tt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Cn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;yt.setup(i,r,s,n,c);let h,g=gt;if(c!==null&&(h=B.get(c),(g=_t).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?B.get(c).bytesPerElement:1,o=tt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function nn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&dt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ut.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=dt.init(this.clippingPlanes,ge))===!0&&dt.setGlobalState(this.clippingPlanes,t),D!==null&&ft.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];nn(o,n,t,e),r.add(o)}else nn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=tt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let rn=null;function an(){ln.stop()}function sn(){ln.start()}let ln=new ya;ln.setAnimationLoop(function(e){rn&&rn(e)}),typeof self<`u`&&ln.setContext(self),this.setAnimationLoop=function(e){rn=e,St.setAnimationLoop(e),e===null?ln.stop():ln.start()},St.addEventListener(`sessionstart`,an),St.addEventListener(`sessionend`,sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){fi(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=St.enabled===!0&&St.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(t),t=St.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ut.get(e,C.length),x.init(t),x.state.textureUnits=nt.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,pi,t.reversedDepth),ge=this.localClippingEnabled,he=dt.init(this.clippingPlanes,ge),b=lt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&dn(e,t,-1/0,T.sortObjects)}dn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(P,F),(Se=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1)&&pt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&dt.beginShadows();let i=x.state.shadowsArray;if(ft.render(i,e,t),he===!0&&dt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);Se&&pt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(b,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),Se&&pt.render(e),pn(b,e,t)}M!==null&&ee===0&&(nt.updateMultisampleRenderTarget(M),nt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),yt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],nt.setTextureUnits(x.state.textureUnits),he===!0&&dt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function dn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=it.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&dt.setGlobalState(T.clippingPlanes,n),r&&R.viewport(N.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ei(1,1,{generateMipmaps:!0,type:e?tn:on,minFilter:mi,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&pt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&dt.setGlobalState(T.clippingPlanes,r),hn(e,n,r),nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gn(o,t,n,s,l,c)}}function gn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function vn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=be);let r=tt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=z.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,en),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=dt.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e,t,n,r,i){let a=tt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=vl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=tt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e,t,n,r,i){t.isScene!==!0&&(t=be),nt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:lr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=z.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=tt.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==ne)){let t=e===ne&&r.id===te;dt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==dt.numPlanes||v.numIntersection!==dt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?bn(r,t,i,s,h):yn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,ve.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,nt),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,nt),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,nt),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,nt)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,nt))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,nt),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,nt),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,nt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&mt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=ef()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&wn(j,k),a&&r.fog===!0&&ct.refreshFogUniforms(j,a),ct.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}vl.upload(L,xn(v),j,nt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(vl.upload(L,xn(v),j,nt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];bt.update(n,w),bt.bind(n,w)}}return w}function wn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=tt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),tt.get(e.texture).__webglTexture=t,tt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=tt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=tt.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,R.viewport(N),R.scissor(re),R.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)nt.setupRenderTarget(e);else if(o.__hasExternalTextures)nt.rebindTextures(e,tt.get(e.texture).__webglTexture,tt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&tt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);nt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=tt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&nt.useMultisampledRTT(e)===!1?tt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(ue).multiplyScalar(le).round(),re.copy(de).multiplyScalar(le).round(),ie=fe;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(N),R.scissor(re),R.setScissorTest(ie),i){let r=tt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=tt.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=tt.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}te=-1};function En(e){let t=tt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){fi(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){fi(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){fi(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,vt.convert(c),vt.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,vt.convert(u),vt.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await si(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;nt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=vt.convert(t.format),_=vt.convert(t.type),v;t.isData3DTexture?(nt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(nt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(nt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=tt.get(e),r=tt.get(t),h=tt.get(n.__renderTarget),g=tt.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,tt.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||tt.has(e)){let n=tt.get(e),r=tt.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){tt.get(e).__webglFramebuffer===void 0&&nt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?nt.setTextureCube(e,0):e.isData3DTexture?nt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?nt.setTexture2DArray(e,0):nt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,R.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lr._getDrawingBufferColorSpace(e),t.unpackColorSpace=lr._getUnpackColorSpace()}},nf=JSON.parse(`[-74.71,45,-74.43,45,-74.01,45,-73.6,45,-73.18,45,-72.77,45.01,-72.35,45.01,-71.93,45.01,-71.52,45.01,-71.42,45.2,-71.33,45.29,-71.2,45.26,-71.06,45.31,-70.96,45.33,-70.9,45.26,-70.84,45.31,-70.8,45.4,-70.71,45.41,-70.71,45.5,-70.59,45.64,-70.47,45.71,-70.41,45.8,-70.33,45.87,-70.29,45.94,-70.3,46.06,-70.28,46.15,-70.25,46.25,-70.18,46.34,-70.07,46.44,-70.04,46.57,-70.01,46.71,-69.87,46.84,-69.72,46.99,-69.63,47.08,-69.47,47.24,-69.36,47.35,-69.3,47.4,-69.24,47.46,-69.15,47.45,-69.05,47.43,-69.06,47.34,-69.05,47.27,-68.94,47.21,-68.83,47.2,-68.67,47.25,-68.48,47.29,-68.38,47.32,-68.31,47.36,-68.1,47.28,-67.93,47.17,-67.81,47.08,-67.8,46.94,-67.8,46.78,-67.8,46.62,-67.79,46.5,-67.79,46.34,-67.79,46.21,-67.79,46.04,-67.78,45.95,-67.78,45.89,-67.78,45.82,-67.8,45.73,-67.73,45.69,-67.66,45.64,-67.53,45.61,-67.43,45.6,-67.42,45.53,-67.5,45.47,-67.45,45.42,-67.44,45.34,-67.47,45.28,-67.4,45.21,-67.32,45.15,-67.25,45.2,-67.17,45.18,-67.1,45.09,-67.08,44.99,-67.11,44.88,-67.01,44.87,-67.19,44.67,-67.37,44.7,-67.46,44.66,-67.56,44.65,-67.6,44.58,-67.73,44.57,-67.84,44.58,-67.91,44.45,-67.98,44.42,-68.06,44.39,-68.09,44.44,-68.15,44.5,-68.24,44.52,-68.32,44.47,-68.42,44.47,-68.52,44.38,-68.51,44.3,-68.61,44.31,-68.72,44.34,-68.81,44.34,-68.71,44.44,-68.79,44.45,-68.76,44.57,-68.85,44.49,-68.96,44.43,-68.96,44.35,-69.06,44.17,-69.07,44.1,-69.14,44.04,-69.23,43.99,-69.35,44,-69.44,43.96,-69.48,43.91,-69.54,43.96,-69.59,43.89,-69.64,43.95,-69.73,43.85,-69.8,43.91,-69.79,43.81,-69.87,43.82,-69.98,43.79,-69.96,43.86,-70.06,43.83,-70.18,43.77,-70.27,43.67,-70.2,43.63,-70.36,43.48,-70.52,43.35,-70.64,43.14,-70.73,43.07,-70.78,42.94,-70.83,42.83,-70.78,42.72,-70.74,42.67,-70.62,42.67,-70.66,42.62,-70.75,42.57,-70.83,42.55,-70.87,42.5,-70.93,42.43,-71.04,42.33,-70.82,42.27,-70.74,42.23,-70.62,42.04,-70.55,41.94,-70.52,41.8,-70.43,41.76,-70.3,41.73,-70.13,41.77,-70,41.83,-70.09,41.98,-70.17,42.06,-69.98,41.96,-69.94,41.81,-69.93,41.71,-70.06,41.68,-70.4,41.63,-70.48,41.58,-70.66,41.53,-70.66,41.61,-70.67,41.71,-70.97,41.55,-71.08,41.54,-71.17,41.49,-71.2,41.64,-71.15,41.75,-71.27,41.68,-71.33,41.76,-71.37,41.7,-71.43,41.63,-71.44,41.45,-71.52,41.38,-71.77,41.33,-71.93,41.34,-72.07,41.33,-72.27,41.29,-72.37,41.31,-72.48,41.28,-72.85,41.27,-73.02,41.22,-73.18,41.18,-73.58,41.02,-73.67,40.97,-73.78,40.88,-73.85,40.83,-73.95,40.78,-73.95,40.84,-73.91,40.91,-73.87,41.06,-73.88,41.17,-73.97,41.25,-73.92,41.14,-73.91,41,-73.93,40.91,-74.03,40.76,-74.12,40.69,-74.19,40.65,-74.26,40.53,-74.24,40.46,-74.05,40.43,-73.97,40.4,-73.96,40.33,-73.97,40.25,-74,40.17,-74.03,40.07,-74.05,39.92,-74.08,39.79,-74.07,39.99,-74.12,39.94,-74.18,39.73,-74.26,39.61,-74.33,39.54,-74.39,39.49,-74.43,39.39,-74.52,39.35,-74.6,39.29,-74.64,39.21,-74.8,39,-74.92,38.94,-74.92,39.05,-74.9,39.15,-74.98,39.19,-75.05,39.21,-75.13,39.21,-75.23,39.28,-75.35,39.34,-75.52,39.49,-75.52,39.6,-75.47,39.71,-75.42,39.79,-75.35,39.83,-75.15,39.87,-75.1,39.93,-75.17,39.89,-75.32,39.86,-75.4,39.83,-75.47,39.78,-75.5,39.72,-75.59,39.64,-75.57,39.55,-75.57,39.48,-75.52,39.4,-75.41,39.28,-75.39,39.09,-75.31,38.97,-75.18,38.82,-75.09,38.78,-75.13,38.63,-75.19,38.59,-75.11,38.6,-75.04,38.5,-75.04,38.43,-75.07,38.37,-75.09,38.43,-75.14,38.3,-75.22,38.24,-75.29,38.13,-75.35,38.06,-75.6,37.63,-75.59,37.56,-75.7,37.52,-75.77,37.47,-75.85,37.3,-75.93,37.15,-75.98,37.21,-75.97,37.4,-75.89,37.62,-75.79,37.76,-75.72,37.82,-75.66,37.95,-75.74,37.97,-75.85,37.97,-75.83,38.03,-75.85,38.14,-75.93,38.17,-75.87,38.26,-75.86,38.36,-75.94,38.31,-76.02,38.3,-76.12,38.32,-76.21,38.36,-76.26,38.44,-76.29,38.49,-76.26,38.6,-76.11,38.6,-76,38.6,-76.17,38.71,-76.28,38.77,-76.34,38.71,-76.3,38.82,-76.17,38.85,-76.19,38.91,-76.33,38.91,-76.31,39.01,-76.19,38.99,-76.14,39.08,-76.22,39.06,-76.24,39.19,-76.15,39.32,-76.07,39.37,-75.98,39.37,-75.88,39.38,-76,39.41,-75.91,39.47,-75.96,39.58,-76.06,39.56,-76.08,39.47,-76.14,39.4,-76.22,39.42,-76.26,39.35,-76.33,39.4,-76.36,39.32,-76.4,39.25,-76.57,39.27,-76.49,39.16,-76.42,39.07,-76.55,39.07,-76.52,39,-76.5,38.94,-76.52,38.84,-76.54,38.74,-76.5,38.53,-76.46,38.48,-76.42,38.42,-76.44,38.36,-76.51,38.4,-76.65,38.54,-76.68,38.61,-76.67,38.54,-76.64,38.45,-76.41,38.27,-76.37,38.2,-76.33,38.14,-76.46,38.17,-76.59,38.23,-76.77,38.26,-76.87,38.39,-76.89,38.29,-76.95,38.35,-77,38.44,-77.15,38.4,-77.23,38.41,-77.24,38.49,-77.14,38.65,-77.05,38.71,-77.02,38.78,-77.03,38.89,-77.05,38.78,-77.09,38.72,-77.16,38.68,-77.26,38.6,-77.28,38.53,-77.31,38.4,-77.23,38.34,-77.11,38.37,-76.91,38.2,-76.65,38.13,-76.55,38.09,-76.47,38.01,-76.35,37.96,-76.26,37.89,-76.29,37.8,-76.3,37.72,-76.44,37.67,-76.79,37.94,-76.94,38.1,-77.07,38.17,-76.92,38.03,-76.85,37.94,-76.71,37.81,-76.62,37.76,-76.55,37.67,-76.48,37.63,-76.3,37.57,-76.37,37.53,-76.27,37.49,-76.25,37.43,-76.26,37.36,-76.4,37.39,-76.39,37.3,-76.54,37.31,-76.76,37.51,-76.61,37.32,-76.5,37.25,-76.4,37.21,-76.33,37.15,-76.28,37.05,-76.4,36.99,-76.46,37.03,-76.6,37.14,-76.63,37.22,-77.01,37.32,-77.25,37.33,-77,37.27,-76.92,37.23,-76.77,37.18,-76.67,37.17,-76.63,37.05,-76.51,36.96,-76.49,36.9,-76.4,36.89,-76.24,36.95,-76.14,36.93,-76,36.91,-75.94,36.77,-75.89,36.66,-75.76,36.23,-75.56,35.88,-75.53,35.82,-75.58,35.87,-75.73,36.1,-75.81,36.27,-75.89,36.57,-75.92,36.63,-75.96,36.57,-75.99,36.47,-75.93,36.38,-75.87,36.27,-75.82,36.11,-75.88,36.18,-75.95,36.21,-76.06,36.23,-76.15,36.28,-76.14,36.22,-76.15,36.15,-76.27,36.19,-76.23,36.12,-76.32,36.14,-76.42,36.07,-76.56,36.02,-76.68,36.07,-76.72,36.15,-76.73,36.23,-76.74,36.13,-76.72,36.03,-76.73,35.96,-76.61,35.94,-76.5,35.96,-76.36,35.95,-76.26,35.97,-76.07,35.97,-76.06,35.88,-76.07,35.79,-76.08,35.69,-76,35.72,-75.98,35.9,-75.85,35.96,-75.77,35.9,-75.74,35.77,-75.78,35.65,-75.97,35.51,-76.1,35.38,-76.28,35.37,-76.39,35.4,-76.49,35.4,-76.53,35.51,-76.61,35.53,-76.64,35.45,-76.74,35.43,-76.89,35.46,-77.04,35.53,-76.97,35.46,-76.6,35.33,-76.51,35.27,-76.57,35.22,-76.61,35.15,-76.63,35.07,-76.78,34.99,-76.86,35.01,-77.07,35.15,-76.97,35.02,-76.9,34.97,-76.74,34.94,-76.46,34.99,-76.36,34.94,-76.44,34.84,-76.52,34.78,-76.62,34.77,-76.71,34.75,-76.8,34.7,-76.89,34.7,-77.05,34.7,-77.13,34.71,-77.25,34.61,-77.36,34.62,-77.38,34.69,-77.41,34.59,-77.38,34.53,-77.52,34.45,-77.65,34.36,-77.75,34.28,-77.86,34.15,-77.89,34.05,-77.93,33.94,-77.92,34.07,-77.95,34.17,-77.97,33.99,-78.01,33.91,-78.41,33.92,-78.58,33.87,-78.84,33.72,-78.92,33.66,-79.14,33.41,-79.2,33.24,-79.24,33.31,-79.23,33.4,-79.28,33.32,-79.23,33.18,-79.42,33.04,-79.5,33.03,-79.59,33,-79.62,32.91,-79.74,32.82,-79.8,32.79,-79.93,32.81,-79.89,32.73,-79.94,32.67,-80.02,32.62,-80.12,32.59,-80.23,32.58,-80.36,32.5,-80.46,32.52,-80.57,32.53,-80.53,32.48,-80.47,32.42,-80.48,32.35,-80.58,32.29,-80.65,32.4,-80.71,32.34,-80.8,32.45,-80.8,32.36,-80.77,32.3,-80.7,32.25,-80.76,32.14,-80.85,32.11,-80.87,32.03,-80.92,31.94,-81.05,31.89,-81.1,31.84,-81.1,31.75,-81.2,31.7,-81.16,31.65,-81.24,31.58,-81.18,31.53,-81.22,31.47,-81.29,31.37,-81.38,31.35,-81.29,31.26,-81.37,31.17,-81.44,31.2,-81.46,31.13,-81.47,31.01,-81.5,30.91,-81.52,30.8,-81.5,30.73,-81.46,30.64,-81.38,30.27,-81.34,30.14,-81.25,29.79,-81.1,29.46,-80.9,29.05,-80.56,28.56,-80.52,28.49,-80.57,28.43,-80.58,28.37,-80.59,28.27,-80.57,28.18,-80.53,28.07,-80.46,27.9,-80.61,28.18,-80.62,28.32,-80.61,28.52,-80.65,28.45,-80.66,28.38,-80.73,28.46,-80.69,28.58,-80.77,28.63,-80.77,28.73,-80.82,28.64,-80.79,28.56,-80.75,28.38,-80.69,28.27,-80.65,28.18,-80.23,27.21,-80.12,27.08,-80.09,26.99,-80.05,26.81,-80.04,26.57,-80.11,26.13,-80.13,25.83,-80.22,25.74,-80.3,25.62,-80.33,25.43,-80.37,25.33,-80.48,25.23,-80.74,25.16,-80.86,25.18,-81.01,25.13,-81.11,25.14,-81.17,25.23,-81.14,25.31,-80.97,25.22,-80.98,25.31,-81.06,25.34,-81.23,25.58,-81.34,25.73,-81.37,25.83,-81.57,25.89,-81.72,25.98,-81.81,26.15,-81.87,26.43,-81.96,26.49,-81.9,26.6,-81.83,26.69,-81.92,26.63,-81.97,26.55,-82.08,26.7,-82.07,26.89,-82.01,26.96,-82.1,26.96,-82.18,26.94,-82.17,26.87,-82.24,26.85,-82.35,26.94,-82.44,27.06,-82.62,27.4,-82.72,27.5,-82.64,27.52,-82.52,27.68,-82.43,27.77,-82.4,27.84,-82.45,27.9,-82.52,27.88,-82.58,27.96,-82.68,27.96,-82.63,27.9,-82.61,27.78,-82.66,27.72,-82.74,27.71,-82.81,27.78,-82.84,27.85,-82.75,28.24,-82.66,28.49,-82.65,28.77,-82.65,28.89,-82.77,29.05,-83.29,29.45,-83.7,29.93,-84.04,30.1,-84.31,30.06,-84.38,29.98,-84.38,29.91,-84.55,29.9,-84.8,29.77,-84.89,29.78,-84.97,29.75,-85.19,29.71,-85.32,29.68,-85.41,29.77,-85.41,29.84,-85.38,29.79,-85.36,29.88,-85.5,29.98,-85.68,30.12,-85.66,30.19,-85.6,30.29,-85.74,30.24,-85.75,30.17,-85.86,30.21,-86.18,30.33,-86.45,30.4,-86.24,30.43,-86.13,30.4,-86.17,30.46,-86.26,30.49,-86.37,30.48,-86.53,30.47,-86.6,30.42,-86.68,30.4,-86.97,30.37,-87.2,30.34,-87.12,30.4,-86.99,30.43,-86.96,30.5,-87,30.57,-87.07,30.5,-87.17,30.54,-87.18,30.45,-87.25,30.4,-87.28,30.34,-87.48,30.29,-87.44,30.36,-87.62,30.26,-88,30.23,-87.9,30.26,-87.79,30.29,-87.86,30.41,-87.93,30.45,-87.92,30.56,-87.95,30.63,-88.01,30.69,-88.08,30.57,-88.12,30.42,-88.25,30.36,-88.35,30.37,-88.69,30.35,-88.82,30.41,-88.9,30.42,-89.05,30.37,-89.23,30.33,-89.32,30.35,-89.44,30.22,-89.59,30.17,-89.96,30.27,-90.05,30.35,-90.13,30.37,-90.23,30.38,-90.33,30.28,-90.41,30.14,-90.28,30.06,-90.18,30.03,-90,30.06,-89.89,30.13,-89.81,30.12,-89.74,30.17,-89.66,30.12,-89.78,30.05,-89.74,29.93,-89.63,29.9,-89.56,30,-89.5,30.06,-89.4,30.05,-89.4,29.98,-89.36,29.92,-89.36,29.84,-89.46,29.79,-89.59,29.72,-89.66,29.68,-89.72,29.62,-89.68,29.54,-89.58,29.49,-89.51,29.42,-89.25,29.33,-89.12,29.25,-89.02,29.2,-89.02,29.14,-89.11,29.1,-89.16,29.02,-89.24,29.08,-89.33,29,-89.35,29.07,-89.44,29.19,-89.52,29.25,-89.62,29.3,-89.72,29.31,-89.79,29.33,-89.82,29.42,-89.88,29.46,-90.16,29.54,-90.1,29.46,-90.05,29.34,-90.08,29.24,-90.1,29.18,-90.21,29.1,-90.3,29.26,-90.38,29.3,-90.5,29.3,-90.59,29.27,-90.68,29.15,-91,29.19,-91.29,29.29,-91.15,29.32,-91.24,29.46,-91.25,29.56,-91.33,29.51,-91.51,29.56,-91.57,29.6,-91.67,29.75,-91.82,29.75,-91.89,29.84,-92.02,29.8,-92.08,29.76,-92.13,29.7,-92.06,29.62,-92.26,29.56,-92.67,29.6,-92.79,29.63,-92.95,29.71,-93.17,29.78,-93.28,29.79,-93.39,29.78,-93.7,29.77,-93.83,29.72,-93.88,29.81,-93.81,29.85,-93.77,29.91,-93.79,29.98,-93.94,29.81,-93.89,29.72,-94.1,29.67,-94.57,29.48,-94.76,29.38,-94.53,29.55,-94.6,29.57,-94.73,29.54,-94.73,29.66,-94.74,29.75,-94.83,29.75,-94.89,29.68,-94.98,29.71,-94.99,29.53,-94.93,29.46,-94.89,29.37,-95.02,29.26,-95.14,29.17,-95.15,29.08,-95.27,28.96,-95.39,28.9,-95.65,28.75,-95.73,28.71,-95.85,28.64,-96.02,28.59,-96.18,28.5,-96.13,28.56,-96.01,28.63,-96.12,28.62,-96.27,28.66,-96.37,28.66,-96.45,28.59,-96.53,28.65,-96.58,28.72,-96.53,28.49,-96.42,28.46,-96.49,28.41,-96.56,28.37,-96.68,28.34,-96.77,28.42,-96.8,28.32,-96.81,28.22,-96.89,28.16,-96.93,28.22,-97.02,28.16,-97.16,28.14,-97.14,28.06,-97.03,28.09,-97.07,27.99,-97.17,27.88,-97.25,27.85,-97.38,27.87,-97.29,27.67,-97.38,27.42,-97.44,27.33,-97.52,27.31,-97.68,27.39,-97.77,27.46,-97.69,27.29,-97.48,27.24,-97.47,27.17,-97.52,27.05,-97.56,26.97,-97.53,26.91,-97.49,26.76,-97.47,26.69,-97.44,26.49,-97.4,26.4,-97.21,26.07,-97.14,26.03,-97.15,25.96,-97.28,25.94,-97.35,25.88,-97.44,25.89,-97.59,25.98,-97.8,26.04,-98.08,26.06,-98.28,26.11,-98.38,26.18,-98.48,26.22,-98.6,26.24,-98.69,26.28,-98.77,26.34,-98.87,26.38,-99.01,26.4,-99.11,26.45,-99.17,26.56,-99.23,26.76,-99.3,26.88,-99.44,27.04,-99.44,27.17,-99.46,27.23,-99.5,27.29,-99.49,27.4,-99.49,27.47,-99.51,27.55,-99.6,27.64,-99.76,27.73,-99.89,27.87,-100,28.05,-100.11,28.17,-100.22,28.24,-100.3,28.33,-100.33,28.43,-100.35,28.49,-100.4,28.61,-100.55,28.82,-100.64,28.97,-100.66,29.07,-100.76,29.18,-100.93,29.31,-101.02,29.4,-101.04,29.46,-101.3,29.63,-101.38,29.74,-101.51,29.77,-101.61,29.79,-101.75,29.78,-101.99,29.8,-102.16,29.83,-102.27,29.87,-102.39,29.81,-102.48,29.77,-102.61,29.75,-102.73,29.64,-102.83,29.44,-102.88,29.31,-102.89,29.22,-103.02,29.13,-103.09,29.04,-103.17,29,-103.26,29,-103.42,29.07,-103.66,29.21,-103.85,29.29,-103.99,29.32,-104.11,29.39,-104.22,29.48,-104.31,29.54,-104.4,29.57,-104.5,29.68,-104.62,29.85,-104.68,29.99,-104.68,30.13,-104.83,30.45,-104.92,30.58,-104.98,30.65,-105.1,30.72,-105.27,30.81,-105.52,30.98,-105.81,31.24,-106.02,31.4,-106.15,31.45,-106.26,31.54,-106.35,31.68,-106.44,31.76,-106.67,31.77,-106.89,31.77,-107.11,31.77,-107.33,31.77,-107.55,31.78,-107.77,31.78,-107.99,31.78,-108.21,31.78,-108.21,31.67,-108.21,31.55,-108.22,31.44,-108.22,31.33,-108.57,31.33,-108.92,31.33,-109.27,31.33,-109.63,31.33,-109.98,31.33,-110.34,31.33,-110.69,31.33,-111.04,31.33,-111.52,31.47,-111.99,31.62,-112.46,31.77,-112.94,31.92,-113.41,32.06,-113.89,32.21,-114.36,32.36,-114.84,32.51,-114.79,32.56,-114.72,32.72,-114.84,32.71,-115.12,32.68,-115.41,32.66,-115.7,32.64,-115.98,32.62,-116.27,32.6,-116.56,32.58,-116.84,32.55,-117.13,32.53,-117.14,32.65,-117.24,32.66,-117.27,32.81,-117.25,32.87,-117.26,32.94,-117.32,33.1,-117.47,33.3,-117.79,33.54,-117.95,33.62,-118.08,33.72,-118.16,33.75,-118.26,33.76,-118.41,33.74,-118.39,33.86,-118.51,34.02,-118.6,34.03,-118.83,34.02,-119.14,34.11,-119.23,34.16,-119.27,34.26,-119.41,34.34,-119.61,34.42,-119.71,34.4,-119.85,34.41,-120.05,34.47,-120.17,34.48,-120.4,34.46,-120.48,34.47,-120.56,34.54,-120.65,34.58,-120.63,34.67,-120.64,34.75,-120.62,34.81,-120.66,34.95,-120.63,35.08,-120.71,35.16,-120.86,35.21,-120.88,35.27,-120.86,35.36,-120.9,35.43,-121.02,35.48,-121.14,35.61,-121.28,35.68,-121.34,35.79,-121.43,35.86,-121.46,35.93,-121.67,36.15,-121.88,36.33,-121.91,36.43,-121.92,36.57,-121.83,36.66,-121.79,36.73,-121.79,36.8,-121.88,36.94,-122.17,36.99,-122.4,37.21,-122.41,37.37,-122.5,37.54,-122.5,37.65,-122.51,37.77,-122.39,37.79,-122.37,37.66,-122.3,37.59,-122.17,37.5,-122.07,37.48,-122.13,37.54,-122.16,37.63,-122.22,37.73,-122.3,37.79,-122.33,37.9,-122.39,37.96,-122.31,38.01,-122.22,38.04,-122.09,38.05,-121.72,38.03,-121.64,38.06,-121.52,38.06,-121.63,38.08,-121.75,38.08,-121.88,38.07,-121.99,38.12,-122.15,38.07,-122.34,38.14,-122.48,38.11,-122.5,37.95,-122.47,37.84,-122.58,37.87,-122.68,37.9,-122.76,37.95,-122.87,38.03,-123,37.99,-122.97,38.1,-122.98,38.23,-122.88,38.12,-122.91,38.2,-122.99,38.28,-123.12,38.45,-123.29,38.54,-123.43,38.68,-123.7,38.91,-123.72,39.11,-123.82,39.37,-123.78,39.52,-123.78,39.62,-123.83,39.78,-123.89,39.86,-124.11,40.1,-124.33,40.25,-124.36,40.37,-124.37,40.49,-124.33,40.6,-124.28,40.71,-124.21,40.75,-124.2,40.82,-124.13,40.97,-124.14,41.16,-124.07,41.38,-124.07,41.46,-124.12,41.62,-124.16,41.72,-124.25,41.79,-124.21,41.89,-124.21,41.98,-124.35,42.12,-124.41,42.3,-124.42,42.38,-124.4,42.58,-124.44,42.67,-124.54,42.81,-124.5,42.94,-124.46,43.01,-124.35,43.34,-124.2,43.42,-124.29,43.41,-124.24,43.54,-124.19,43.65,-124.13,44.06,-124.1,44.33,-124.05,44.42,-124.07,44.52,-124.04,44.65,-124.06,44.78,-123.95,45.4,-123.96,45.48,-123.93,45.58,-123.96,45.84,-123.95,46.14,-123.99,46.22,-123.91,46.18,-123.67,46.18,-123.52,46.22,-123.4,46.16,-123.32,46.14,-123.22,46.15,-123.3,46.17,-123.4,46.22,-123.47,46.27,-123.65,46.27,-123.9,46.27,-124.07,46.28,-124.04,46.37,-124.05,46.49,-124.04,46.61,-124.02,46.52,-123.95,46.43,-123.91,46.53,-123.89,46.66,-123.96,46.71,-124.07,46.74,-124.11,46.86,-123.84,46.96,-123.99,46.98,-124.04,47.03,-124.12,47,-124.17,47.09,-124.2,47.21,-124.31,47.4,-124.38,47.66,-124.46,47.78,-124.62,47.9,-124.66,47.97,-124.7,48.15,-124.68,48.29,-124.71,48.38,-124.43,48.3,-124.17,48.24,-124.1,48.2,-123.98,48.17,-123.3,48.12,-123.16,48.15,-123.03,48.08,-122.91,48.08,-122.78,48.14,-122.77,48.08,-122.74,48.01,-122.68,47.93,-122.78,47.74,-122.82,47.79,-123.05,47.55,-123.13,47.44,-123.14,47.36,-123.03,47.36,-122.92,47.41,-123.02,47.4,-123.06,47.45,-122.98,47.56,-122.91,47.61,-122.81,47.66,-122.76,47.7,-122.72,47.76,-122.61,47.84,-122.59,47.92,-122.51,47.82,-122.62,47.71,-122.61,47.62,-122.59,47.53,-122.56,47.46,-122.58,47.29,-122.71,47.32,-122.77,47.22,-122.81,47.33,-122.92,47.29,-122.99,47.17,-122.91,47.13,-122.81,47.15,-122.73,47.11,-122.63,47.14,-122.54,47.28,-122.46,47.3,-122.35,47.37,-122.37,47.53,-122.37,47.6,-122.41,47.68,-122.38,47.75,-122.39,47.82,-122.33,47.9,-122.24,48.01,-122.32,48.08,-122.39,48.17,-122.39,48.09,-122.49,48.13,-122.53,48.2,-122.47,48.26,-122.49,48.37,-122.58,48.43,-122.66,48.45,-122.54,48.49,-122.51,48.55,-122.51,48.67,-122.54,48.76,-122.65,48.76,-122.72,48.85,-122.79,48.99,-122.69,48.99,-122.26,48.99,-121.83,48.99,-121.41,48.99,-120.98,48.99,-120.56,48.99,-120.13,48.99,-119.7,48.99,-119.27,48.99,-118.85,48.99,-118.42,48.99,-118,48.99,-117.57,48.99,-117.14,48.99,-116.72,48.99,-116.29,48.99,-115.87,48.99,-115.44,48.99,-115.01,48.99,-114.58,48.99,-114.16,48.99,-113.73,48.99,-113.31,48.99,-112.88,48.99,-112.45,48.99,-112.03,48.99,-111.6,48.99,-111.17,48.99,-110.75,48.99,-110.32,48.99,-109.9,48.99,-109.47,48.99,-109.04,48.99,-108.61,48.99,-108.19,48.99,-107.76,48.99,-107.34,48.99,-106.91,48.99,-106.48,48.99,-106.06,48.99,-105.63,48.99,-105.21,48.99,-104.78,48.99,-104.35,48.99,-103.92,48.99,-103.5,48.99,-103.07,48.99,-102.65,48.99,-102.22,48.99,-101.79,48.99,-101.37,48.99,-100.94,48.99,-100.51,48.99,-100.09,48.99,-99.66,48.99,-99.24,48.99,-98.81,48.99,-98.38,48.99,-97.96,48.99,-97.53,48.99,-97.1,48.99,-96.68,48.99,-96.25,48.99,-95.82,48.99,-95.4,48.99,-95.16,48.99,-95.16,49.2,-95.15,49.37,-94.94,49.35,-94.86,49.3,-94.84,49.12,-94.81,49,-94.71,48.86,-94.68,48.77,-94.41,48.7,-94.06,48.66,-93.85,48.61,-93.8,48.55,-93.71,48.53,-93.56,48.54,-93.46,48.56,-93.38,48.62,-93.26,48.63,-93.16,48.63,-93.05,48.62,-92.84,48.57,-92.73,48.53,-92.58,48.46,-92.5,48.44,-92.46,48.37,-92.41,48.28,-92.3,48.33,-92.17,48.34,-92,48.3,-91.86,48.2,-91.65,48.11,-91.52,48.06,-91.39,48.06,-91.22,48.11,-91.04,48.19,-90.92,48.21,-90.8,48.13,-90.61,48.11,-90.32,48.1,-90.09,48.12,-89.99,48.02,-89.9,48,-89.78,48.02,-89.55,48,-89.46,48,-89.27,48.02,-89.19,48.05,-89.06,48.09,-88.9,48.16,-88.61,48.26,-88.38,48.3,-88.16,48.23,-87.99,48.16,-87.75,48.06,-87.49,47.96,-87.21,47.85,-86.92,47.74,-86.67,47.64,-86.5,47.57,-86.23,47.46,-86.04,47.38,-85.84,47.3,-85.65,47.22,-85.46,47.14,-85.27,47.06,-85.07,46.98,-84.88,46.9,-84.83,46.77,-84.78,46.64,-84.67,46.54,-84.56,46.46,-84.44,46.5,-84.34,46.52,-84.19,46.55,-84.12,46.5,-84.15,46.44,-84.12,46.37,-84.11,46.29,-84.09,46.23,-84.03,46.15,-83.98,46.08,-83.76,46.11,-83.67,46.12,-83.53,46.06,-83.47,45.99,-83.59,45.82,-83.4,45.73,-83.18,45.63,-82.92,45.52,-82.76,45.45,-82.55,45.35,-82.51,45.2,-82.49,45.08,-82.45,44.92,-82.41,44.74,-82.37,44.57,-82.33,44.39,-82.28,44.19,-82.24,44.02,-82.2,43.82,-82.14,43.57,-82.19,43.47,-82.31,43.26,-82.41,43.07,-82.49,42.74,-82.55,42.62,-82.64,42.56,-82.75,42.49,-82.87,42.39,-83,42.33,-83.07,42.3,-83.15,42.14,-83.14,41.98,-83.03,41.83,-82.87,41.75,-82.69,41.68,-82.44,41.68,-82.21,41.78,-81.97,41.89,-81.76,41.99,-81.51,42.1,-81.28,42.21,-81.03,42.25,-80.68,42.3,-80.25,42.37,-80.03,42.44,-79.76,42.54,-79.45,42.65,-79.17,42.75,-79.04,42.8,-78.94,42.86,-78.92,42.94,-78.98,42.98,-79.03,43.06,-79.06,43.28,-79.17,43.47,-79,43.53,-78.85,43.58,-78.72,43.62,-78.46,43.63,-78.22,43.63,-77.88,43.63,-77.6,43.63,-77.27,43.63,-77.07,43.63,-76.82,43.63,-76.7,43.78,-76.59,43.92,-76.46,44.06,-76.25,44.21,-76.15,44.3,-76.02,44.36,-75.88,44.42,-75.82,44.47,-75.4,44.77,-75.18,44.9,-75,44.97,-74.86,45,-74.76,45]`),rf=globalThis.early?.area,af=rf??(globalThis.location?new URLSearchParams(location.search).get(`t`):{}.AREA),of=rf??r(),sf=t[af]&&(n[af]||!globalThis.location)?af:of===`any`?(e=>e[Math.random()*e.length|0])(l.length>1?l.filter(e=>e!==o()):l):of;globalThis.location&&a(`flown`,sf);var cf={id:sf,...t[sf],layers:n[sf],dir:sf===`seattle`?`geo/`:`geo/${sf}/`};cf.lay??=cf.targets.map(e=>e.id);var lf=6371,uf=Math.PI/180,df={lat:45.1,lon:63.9},W=cf.at,ff={lat:53.17,lon:158.45},pf=Date.UTC(1984,10,10,17,40),mf=cf.targets;S(mf.map(e=>e.k));var hf={hi:!1,low:null},gf=()=>!hf.hi,_f=[[76.5,-68.7,`ТУЛЕ`],[71.3,-156.8,`БАРРОУ`],[69.4,-133,`ТУКТОЯКТУК`,1],[70.2,-124.7,`КЕЙП-ПАРРИ`,1],[69.1,-105.1,`КЕМБРИДЖ-БЕЙ`,1],[68.8,-81.2,`ХОЛЛ-БИЧ`],[64.3,-149.2,`КЛИР`],[54.4,-110.2,`КОЛД-ЛЕЙК`,1],[49.7,-124.9,`КОМОКС`],...cf.rad].map(([e,t,n,r])=>({...r?Sf(e,t,110+90*Math.random(),Math.random()*6.28):{lat:e,lon:t},guess:{lat:e,lon:t},name:n,known:!r,ghost:!1,get r(){return hf.low==null?hf.hi?700:340:Math.min(340,4.12*(Math.sqrt(Math.max(0,hf.low))+5.5))}})),[vf,yf]=cf.ship,bf=cf.id===`seattle`?`chart`:`chart-`+cf.id,xf={...Sf(vf,yf,130*Math.random(),Math.random()*6.28),guess:{lat:vf,lon:yf},hdg:Math.random()*6.28,name:`АВИАНОСЕЦ`,known:!1,r:300};function Sf(e,t,n,r){return{lat:e+n*Math.cos(r)/111.2,lon:t+n*Math.sin(r)/(111.2*Math.cos(e*uf))}}var Cf=()=>_f.filter(e=>!(e.ghost&&e.known)).map(e=>({...e.known?{lat:e.lat,lon:e.lon}:e.guess,name:e.known?e.name:e.name+` ?`,sure:e.known,r:e.r,key:e.name})),wf=(e,t)=>1/(100-45*Math.max(0,1-e/t)),Tf=(e,t,n=1)=>{let r=e*uf,i=t*uf,a=Math.cos(r);return[n*a*Math.cos(i),n*a*Math.sin(i),n*Math.sin(r)]},Ef=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function ep(e,t){let n=e*uf,r=t*uf,i=Math.sin(n),a=Math.cos(n),o=Math.sin(r),s=Math.cos(r);return{e:[-o,s,0],u:[a*s,a*o,i],s:[i*s,i*o,-a]}}function G(e,t){let n=Tf(e.lat,e.lon),r=Tf(t.lat,t.lon),i=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]];return lf*Math.atan2(Math.hypot(...i),Ef(n,r))}function tp(e,t){let n=ep(e.lat,e.lon),r=Tf(t.lat,t.lon);return Math.atan2(Ef(r,n.e),-Ef(r,n.s))}function np(e,t,n){let r=ep(e.lat,e.lon),i=n/lf,a=Math.sin(t),o=Math.cos(t),s=Math.cos(i),c=Math.sin(i),l=[0,1,2].map(e=>r.e[e]*a-r.s[e]*o),u=[0,1,2].map(e=>r.u[e]*s+l[e]*c),d=[0,1,2].map(e=>l[e]*s-r.u[e]*c),f={lat:Math.asin(Math.max(-1,Math.min(1,u[2])))/uf,lon:Math.atan2(u[1],u[0])/uf},p=ep(f.lat,f.lon);return f.hdg=Math.atan2(Ef(d,p.e),-Ef(d,p.s)),f}var rp=e=>Math.atan2(Math.sin(e),Math.cos(e));function ip(e){let t=(e-Date.UTC(2e3,0,1,12))/864e5,n=(357.529+.98560028*t)*uf,r=(280.459+.98564736*t+1.915*Math.sin(n)+.02*Math.sin(2*n))*uf,i=23.43*uf,a=Math.asin(Math.sin(i)*Math.sin(r)),o=Math.atan2(Math.cos(i)*Math.sin(r),Math.cos(r)),s=(280.46062+360.98564737*t)*uf;return Tf(a/uf,(o-s)/uf)}function ap(e){let t=(e-Date.UTC(2e3,0,1,12))/864e5,n=(218.316+13.176396*t+6.289*Math.sin((134.963+13.064993*t)*uf))*uf,r=5.128*Math.sin((93.272+13.22935*t)*uf)*uf,i=23.43*uf,a=(280.46062+360.98564737*t)*uf,o=Math.cos(r)*Math.cos(n),s=Math.cos(r)*Math.sin(n),c=Math.sin(r),l=s*Math.cos(i)-c*Math.sin(i),u=s*Math.sin(i)+c*Math.cos(i);return[o*Math.cos(a)+l*Math.sin(a),l*Math.cos(a)-o*Math.sin(a),u]}var op=(e,t)=>new I(Ef(e,t.e),Ef(e,t.u),Ef(e,t.s));function sp(e,t,n,r,i=0){let a=op(Tf(n,r,lf+i),e);return a.y-=lf+t,a}var cp=[[`ГОРИЗОНТ`,`Gorizont`,-14],[`РАДУГА`,`Raduga`,35],[`ГОРИЗОНТ`,`Gorizont`,53],[`РАДУГА`,`Raduga`,85],[`ГОРИЗОНТ`,`Gorizont`,90],[`РАДУГА`,`Raduga`,128],[`ГОРИЗОНТ`,`Gorizont`,140]].map(([e,t,n])=>({ru:e,en:t,lon:n,slot:Math.abs(n)+`°`+(n<0?`W`:`E`)})),lp=Math.PI*2,up={a:26562,e:.737,i:63.4*uf,P:43082};function dp(e,t,n=null){let r=n??lp*((t-5400)/up.P-e/2)+Math.PI,i=r;for(let e=0;e<9;e++)i-=(i-up.e*Math.sin(i)-r)/(1-up.e*Math.cos(i));let a=2*Math.atan2(Math.sqrt(1+up.e)*Math.sin(i/2),Math.sqrt(1-up.e)*Math.cos(i/2))-Math.PI/2,o=up.a*(1-up.e*Math.cos(i)),s=(-240+e*90)*uf-lp*(t-5400)/86164,c=Math.cos(s),l=Math.sin(s),u=Math.cos(a),d=Math.sin(a)*Math.cos(up.i);return[o*(c*u-l*d),o*(l*u+c*d),o*Math.sin(a)*Math.sin(up.i)]}var fp=(e,t)=>{let n=ep(e.lat,e.lon),r=lf+e.alt/1e3,i=t.map((e,t)=>e-n.u[t]*r),a=Ef(i,n.e),o=-Ef(i,n.s);return{el:Math.atan2(Ef(i,n.u),Math.hypot(a,o))/uf,az:(Math.atan2(a,o)/uf+360)%360}},pp=class{constructor(){this.sats=[],this.on=[null,null],this.at=[0,0]}update(e,t){let n=e.time||0;this.sats=[...cp.map(e=>({...e,id:e.en+e.lon,kind:0,p:Tf(0,e.lon,42164)})),...[0,1,2,3].map(e=>({ru:`МОЛНИЯ`,en:`Molniya`,slot:`№ `+(e+1),id:`m`+e,k:e,kind:1,p:dp(e,n)}))].map(t=>({...t,...fp(e,t.p)})),this.link=this.on.map((e,n)=>{let r=this.sats.filter(e=>e.kind===n),i=r.find(t=>t.id===e);return(!i||i.el<3)&&(i=r.filter(e=>e.el>5).sort((e,t)=>t.el-e.el)[0],this.on[n]!==(i?.id??null)&&(this.on[n]=i?.id??null,this.at[n]=t+2.5+n)),i?{...i,locked:t>this.at[n]}:null});let r=this.link.filter(Boolean).sort((e,t)=>t.locked-e.locked||t.el-e.el);return this.cur=r[0]??null,this.locked=!!this.cur?.locked,this}},mp=_f.filter(e=>!e.known),hp=(()=>{try{return JSON.parse(localStorage.getItem(bf))}catch{return null}})(),gp=e=>{Object.assign(e,Sf(e.guess.lat,e.guess.lon,110+90*Math.random(),Math.random()*6.28),{known:!1,ghost:!1})};if(hp?.r?.length===mp.length&&hp.ship){mp.forEach((e,t)=>Object.assign(e,hp.r[t])),mp.every(e=>e.known)&&gp(mp[Math.random()*mp.length|0]);let e=Sf(hp.ship.lat,hp.ship.lon,60+100*Math.random(),Math.random()*6.28),t=Math.min(1,200/Math.max(1,G(e,{lat:vf,lon:yf})));Object.assign(xf,{lat:vf+(e.lat-vf)*t,lon:yf+(e.lon-yf)*t}),hp.seen&&(xf.guess=hp.seen)}else mp[Math.random()*mp.length|0].ghost=!0;function _p(){let e=({lat:e,lon:t})=>({lat:e,lon:t});try{localStorage.setItem(bf,JSON.stringify({r:mp.map(({lat:e,lon:t,known:n,ghost:r})=>({lat:e,lon:t,known:n,ghost:r})),ship:e(xf),seen:e(xf.known?xf:xf.guess)}))}catch{}}_p();var vp=`#7dffae`,yp=`#2f9a5c`,bp=`#ffd36a`,xp=e=>Math.max(0,Math.min(1,e)),Sp=6.2,Cp=10.2,wp=0,Tp=e=>(e+21.6)*Cp,Ep=class{constructor(){this.last={}}read(e,t,n){let r=e.cfg,i=e=>Math.round(e*100)+`%`;return[[`NOSE`,r[1],`STRAIGHT`,`DOWN 15°`,e=>`DOWN ${(e*15).toFixed(1)}°`],[`VISOR`,r[7],`DOWN`,`SHUT`,i],[`CANARDS`,r[3],`STOWED`,`OUT`,i],[`SCOOPS`,r[5],`SHUT`,`OPEN`,i],[`WINGTIPS`,r[2]/1.22,`LEVEL`,`DOWN 70°`,e=>`DOWN ${Math.round(e*70)}°`],[`FINS`,r[4],`UPRIGHT`,`FLAT`,i],[`GEAR`,e.gearT,`UP`,`DOWN`,i],[`PROBE`,e.droop.k,`STOWED`,`OUT`,i],[`AIRBRAKE`,e.abT||0,`SHUT`,`OUT`,i]]}plan(e,t){let n=this.read(t),r=n.map(([e,t])=>{let n=this.last[e],r=n!==void 0&&Math.abs(t-n)>1e-4;return this.last[e]=t,r}),i=e=>n.find(t=>t[0]===e)[1],a=e=>r[n.findIndex(t=>t[0]===e)]?bp:vp,o=(t,n,r)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),n&&(e.fillStyle=n,e.fill()),r&&(e.strokeStyle=r,e.stroke())},s=Math.cos(i(`WINGTIPS`)*1.22),c=e=>wp+Math.sign(e)*(Math.min(Math.abs(e),Sp)+Math.max(0,Math.abs(e)-Sp)*s)*Cp,l=Array.from({length:60},(e,t)=>-21.6+38.8*t/59);e.lineWidth=2.5,o([...l.map(e=>[c(se(e)),Tp(e)]),...l.toReversed().map(e=>[c(-se(e)),Tp(e)])],`#0a2a18`,yp);let u=l.filter(e=>se(e)>Sp);for(let t of[-1,1]){e.lineWidth=2.5,o([[c(t*Sp),Tp(u[0])],...u.map(e=>[c(t*se(e)),Tp(e)]),[c(t*Sp),Tp(u.at(-1))]],i(`WINGTIPS`)>.01?`#17613a`:`#0a2a18`,a(`WINGTIPS`));{let n=xp(i(`CANARDS`)),r=2.16*t,s=n*2.3;n>.01?o([[c(r),Tp(-7.6)],[c(r+t*s),Tp(-6)],[c(r+t*s),Tp(-5.4)],[c(r),Tp(-5.6)]],`#17613a`,a(`CANARDS`)):(e.setLineDash([3,3]),o([[c(r-t*.2),Tp(-7)],[c(r),Tp(-7)],[c(r),Tp(-4.5)],[c(r-t*.2),Tp(-4.5)]],null,yp),e.setLineDash([]))}{let e=i(`SCOOPS`);o([[c(t*1.18),Tp(.45)],[c(t*2.48),Tp(.45)],[c(t*2.48),Tp(7.8)],[c(t*1.18),Tp(7.8)]],e>.01?`#17613a`:null,a(`SCOOPS`))}i(`AIRBRAKE`)>.01&&o([[c(t*.13),Tp(8.35)],[c(t*1.34),Tp(8.35)],[c(t*1.34),Tp(10.75)],[c(t*.13),Tp(10.75)]],`#17613a`,a(`AIRBRAKE`));{let e=Math.sin(i(`FINS`)*1.45),n=3.4*t;o([[c(n),Tp(8.4)],[c(n+t*2.4*e),Tp(12)],[c(n+t*2.4*e),Tp(14.2)],[c(n),Tp(14)]],e>.02?`#17613a`:null,a(`FINS`))}}{let e=l.filter(e=>e<-15.3);o([...e.map(e=>[c(se(e)),Tp(e)]),...e.toReversed().map(e=>[c(-se(e)),Tp(e)])],i(`NOSE`)>.01?`#17613a`:null,a(`NOSE`))}if(o([[c(-.6),Tp(-14.9)],[c(.6),Tp(-14.9)],[c(.8),Tp(-13)],[c(-.8),Tp(-13)]],i(`VISOR`)>.5?`#17613a`:`#020a06`,a(`VISOR`)),i(`PROBE`)>.01&&(e.strokeStyle=a(`PROBE`),e.lineWidth=5,e.beginPath(),e.moveTo(wp,Tp(-16.7)),e.lineTo(wp,Tp(-16.7-3*i(`PROBE`))),e.stroke()),i(`GEAR`)>.01){e.fillStyle=a(`GEAR`);for(let[t,n]of[[0,-8.6],[-3.1,3.4],[3.1,3.4]]){let r=4+14*i(`GEAR`);e.fillRect(c(t)-5,Tp(n)-r/2,10,r)}}return n.map(([e,t,n,i,a],o)=>[e,t<.002?n:t>.998?i:a(t),r[o]])}},em=1152,tm=800,nm=`#7dffae`,rm=`#2f9a5c`,im=`#17502f`,am=`#ffd36a`,om=`#ff8a6a`,sm=(e,t,n)=>Math.max(t,Math.min(n,e)),cm=e=>Tf(e.lat,e.lon),lm=class{constructor(e,t){this.g=e,this.S=t,this.z=1,this.next=0,this.shape=new Ep}zoom(e){this.z=sm(this.z*Math.exp(e),1,7),this.next=0}draw(e,t,n){return n<this.next&&t===this.pg?!1:(this.pg=t,this.next=n+.12,this.c=e,this.t=n,e.setTransform(1,0,0,1,0,0),e.setLineDash([]),e.fillStyle=`rgba(2,10,6,.72)`,e.fillRect(0,0,em,tm),e.save(),e.translate(em/2,tm/2),e.scale(.93,.92),e.translate(-576,-400),e.lineJoin=`round`,t===3?this.board.paint(this,n):t===2?this.globe():this.systems(),e.restore(),!0)}L(e,t,n,r=30,i=`left`,a=nm){let o=this.c;o.fillStyle=a,o.font=`${r}px "PT Mono"`,o.textAlign=i,o.textBaseline=`alphabetic`,o.fillText(e,t,n)}coast(){let e=this.g.nav.land;if(this.rings||!e)return this.rings;let t=[],n=e=>{let n=new Float32Array(e.length*3),r=99,i=-99,a=999,o=-999;e.forEach(([e,t],s)=>{n.set(Tf(t,e),s*3),r=Math.min(r,t),i=Math.max(i,t),a=Math.min(a,e),o=Math.max(o,e)}),t.push({a:n,size:Math.max(i-r,(o-a)*Math.cos((r+i)/2*uf))})};for(let t of e.features??[e]){let e=t.geometry;for(let t of e.type===`Polygon`?[e.coordinates]:e.coordinates)t.forEach(n)}return this.rings=t}globe(e){let{c:t,z:n,t:r,L:i}=this,{f:a,nav:o,secret:s,sam:c,jets:l,fuelKm:u}=this.S,d=ep(a.lat,a.lon),f=Math.sin(a.hdg),p=Math.cos(a.hdg),{rad:m,cx:h,cy:g,r:_,u:v,o:y}=e??{rad:338*n,cx:em/2,cy:402+150*(1-1/n),r:d.e.map((e,t)=>e*p+d.s[t]*f),u:d.e.map((e,t)=>e*f-d.s[t]*p),o:d.u},b=(e,t=0)=>{let n=t?[e[t],e[t+1],e[t+2]]:e;return[h+Ef(n,_)*m,g-Ef(n,v)*m,Ef(n,y)]},x=(e,n,r,i=[])=>{t.strokeStyle=n,t.lineWidth=r,t.setLineDash(i),t.beginPath();let a=!1;for(let n of e){let[e,r,i]=b(n);i<.02?a=!1:(a?t.lineTo(e,r):t.moveTo(e,r),a=!0)}t.stroke(),t.setLineDash([])},S=(e,t)=>{let n=cm(e),r=cm(t),i=Math.acos(sm(Ef(n,r),-1,1)),a=Math.max(2,Math.ceil(i*30));return Array.from({length:a+1},(e,t)=>{let o=t/a,s=i<1e-5?1-o:Math.sin((1-o)*i)/Math.sin(i),c=i<1e-5?o:Math.sin(o*i)/Math.sin(i);return n.map((e,t)=>e*s+r[t]*c)})};{let e=t.createRadialGradient(h,g,m*.8,h,g,m);e.addColorStop(0,`rgba(40,150,90,0)`),e.addColorStop(.94,`rgba(60,190,115,.10)`),e.addColorStop(1,`rgba(110,255,170,.30)`),t.fillStyle=e,t.beginPath(),t.arc(h,g,m,0,7),t.fill(),t.strokeStyle=rm,t.lineWidth=3,t.stroke()}let C=n>3?10:15;for(let e=-180;e<180;e+=C)x(Array.from({length:33},(t,n)=>Tf(-80+n*5,e)),im,1.4);for(let e=-75;e<=75;e+=C)x(Array.from({length:73},(t,n)=>Tf(e,n*5)),im,1.4);t.save(),t.beginPath(),t.rect(0,0,em,tm),t.clip(),t.strokeStyle=nm,t.lineWidth=2.1,t.beginPath();let w=n<1.6?3:n<3?2:1,T=2.4/n,[E,D,O]=_,[k,A,j]=v,[ee,M,te]=y;for(let{a:e,size:n}of this.coast()??[]){if(n<T)continue;let r=!1;for(let n=0;n<e.length;n+=3*w){let i=e[n],a=e[n+1],o=e[n+2];if(i*ee+a*M+o*te<.015){r=!1;continue}let s=h+(i*E+a*D+o*O)*m,c=g-(i*k+a*A+o*j)*m;r?t.lineTo(s,c):t.moveTo(s,c),r=!0}}t.stroke();let ne=(e,n,r,a)=>{let[o,s,c]=b(cm(e));c<.05||o<0||o>em||s<0||s>tm||(t.strokeStyle=t.fillStyle=r,t.lineWidth=3,t.beginPath(),a===`site`?(t.moveTo(o,s-9),t.lineTo(o+8,s+6),t.lineTo(o-8,s+6),t.closePath()):t.rect(o-7,s-7,14,14),t.stroke(),n&&i.call(this,n,o+15,s+8,23,`left`,r))},N=(e,t)=>Array.from({length:41},(n,r)=>cm(np(e,r/40*6.2832,t)));for(let e of Cf())x(N(e,e.r),om,e.sure?2.4:1.7,e.sure?[]:[4,9]),ne(e,n>2.6?e.name:``,om,`site`);a.up&&l.post&&(x(N(l.post,l.post.R),am,2.6,l.post.sure?[]:[4,9]),ne(l.post,`F-14`,am,`site`)),x(o.trail.map(([e,t])=>Tf(e,t)),rm,3);let re=a;o.route.slice(o.idx).forEach((e,t)=>{x(S(re,e),am,3.4,t?[14,9]:[]),re=e}),o.route.slice(o.idx).forEach(e=>{G(e,W)>60&&G(e,ff)>60&&ne(e,``,am)}),ne(df,`BASE`,nm),ne(ff,`PIER`,nm),s.opened&&ne(W,`AMBER`,am),e&&(o.pred&&x([[a.lat,a.lon],...o.pred.pts].map(([e,t])=>Tf(e,t)),`rgba(255,211,106,.45)`,2,[3,7]),o.route.forEach((e,n)=>{if(n<o.idx)return;let[r,a,s]=b(cm(e));s<.02||(t.strokeStyle=am,t.fillStyle=`#04140a`,t.lineWidth=3,t.beginPath(),t.arc(r,a,10,0,7),t.fill(),t.stroke(),i.call(this,String(n+1),r+16,a-9,24,`left`,am))}));let[ie,ae]=e?b(cm(a)):[h,g],[oe,se]=e?b(cm(np(a,a.hdg,60))):[h,g-1];t.save(),t.translate(ie,ae),t.rotate(Math.atan2(oe-ie,ae-se)),t.translate(-h,-g),t.strokeStyle=`#eafff0`,t.lineWidth=4,t.beginPath(),t.moveTo(h,g-25),t.lineTo(h+15,g+17),t.lineTo(h,g+8),t.lineTo(h-15,g+17),t.closePath(),t.fillStyle=`#04140a`,t.fill(),t.stroke();{let e=r%2.4/2.4;t.strokeStyle=`rgba(125,255,174,${.7*(1-e)})`,t.lineWidth=3,t.beginPath(),t.arc(h,g,24+60*e,0,7),t.stroke()}if(t.restore(),t.restore(),e)return;let ce=(e,n,r,i)=>{t.fillStyle=`rgba(2,10,6,.80)`,t.fillRect(e,n,r,i)},le=o.route[o.idx];if(ce(6,0,250,122),ce(896,0,250,122),ce(6,694,250,100),ce(800,694,346,100),i.call(this,`MAP`,22,46,42),i.call(this,`×${n.toFixed(1)}`,166,46,28,`left`,rm),le){let e=G(a,le),t=G(le,W)<60&&s.opened?`AMBER`:G(le,ff)<60?`PIER`:`POINT `+(o.idx+1),n=Math.round(e*1e3/Math.max(1,a.v));i.call(this,`NEXT `+t,22,100,30,`left`,am),i.call(this,Math.round(e)+` km`,1130,46,36,`right`,am),i.call(this,`TIME ${String(n/60|0).padStart(2,`0`)}:${String(n%60).padStart(2,`0`)}`,1130,100,30,`right`)}else i.call(this,`NO ROUTE`,22,100,30,`left`,am);i.call(this,`${Math.abs(a.lat).toFixed(1)}° ${a.lat<0?`S`:`N`}`,22,736,30),i.call(this,`${Math.abs(a.lon).toFixed(1)}° ${a.lon<0?`W`:`E`}`,22,776,30),i.call(this,`HDG `+String(Math.round(a.hdg/uf+720)%360).padStart(3,`0`)+`°`,1130,736,30,`right`);let P=u();i.call(this,P?`RANGE ${Math.round(P/100)*100} km`:`FUEL ${Math.round(a.fuel)}%`,1130,776,30,`right`),c.on&&this.alarm()}alarm(){let{c:e,t}=this,{sam:n}=this.S;t%.5>.34||(e.fillStyle=`#2a0906`,e.fillRect(386,330,380,74),this.L(`MISSILE ${Math.round(n.d)} km`,576,382,46,`center`,om))}systems(){let{c:e}=this,{f:t,recon:n,sam:r,alert:i,g:a,link:o,secret:s}=this.S,c=this.L.bind(this),l=a.stores,u=e=>Math.round(e*100)+`%`,d=[],f=(t,n,r,i,a=!1,o)=>{a&&d.push(n),c(n,30,t,27,`left`,a?om:nm),c(i,392,t,27,`right`,a?om:nm);for(let n=0;n<26;n++)e.fillStyle=(n+.5)/26<r?a?om:n/26>(o??2)?am:nm:im,e.fillRect(30+n*14,t+12,10,20)},p=122,m=(t,n,r=0)=>{r>1&&d.push(t),c(t,716,p,25,`left`,rm),c(n,1122,p,25,`right`,[nm,am,om][r]),e.strokeStyle=im,e.lineWidth=1.5,e.beginPath(),e.moveTo(716,p+11),e.lineTo(1122,p+11),e.stroke(),p+=39},h=Math.round(t.T),g=t.T>2440;f(136,`FUEL`,t.fuel/100,Math.round(t.fuel)+`%`,t.fuel<12),f(226,`KEROSENE`,t.ker/100,Math.round(t.ker)+`%`,t.mode===0&&t.ker<12),f(316,`SKIN`,h/t.limit,`${h} °C`,g,.86),f(406,`THRUST`,t.thr*+!!t.run,t.run?Math.round(t.thr*100)+`%`:`OFF`),f(496,`LOAD`,Math.abs(t.n)/6,`${t.n.toFixed(1)} G`,Math.abs(t.n)>5.2,.66),f(586,`PRESSURE`,t.q/11e4,`${Math.round(t.q/1e3)} kPa`,!1,.8),t.hi&&t.mode&&f(676,`BORON`,t.bor/100,Math.round(t.bor)+`%`),e.save(),e.translate(554,128),e.scale(1.42,1.42);let _=this.shape.plan(e,a.plane);e.restore(),m(`ENGINE`,t.out?`FLAMEOUT`:t.unstart?`UNSTART`:t.run?t.up?t.boost===1?`BORON`:`GLIDE`:[`TURBOJET`,`RAMJET`,`SCRAMJET`][t.mode]:`OFF`,t.unstart||t.out?2:0),m(`IGNITERS`,`${t.lights} LEFT`,t.lights>1?0:1);for(let[e,n,r]of _)e===`GEAR`&&t.torn||e===`AIRBRAKE`&&t.noBrake?m(e,`TORN OFF`,2):m(e,n,+!!r);m(`AUTOPILOT`,t.ap?`ON`:`OFF`),m(l.kind===`low`?`ARMOUR`:`EQUIPMENT`,{none:t.light?t.film?`COOLING ${Math.ceil(t.cool)}%`:`COOLANT ${Math.ceil(t.cool)}%`:`NONE`,decoy:l.live>0?`DECOY AWAY`:`DECOY`,lens:`LONG LENS`,radar:`SIDE RADAR`,gas:`THRUSTERS`,low:`${Math.ceil(t.plate)}% TILES ${Math.ceil(t.paint)}%`}[l.kind]??`NONE`),m(`FILM`,`${n.left} FRAMES`,+!n.left),m(`SATCOM`,s.deaf||!o.cur?`NO LINK`:o.locked?`LOCKED`:`ACQUIRING`,s.deaf||!o.cur?1:0),m(`ENEMY RADAR`,r.on?`MISSILE`:a.radar?i.on?`WARNED`:`IDENT ${Math.floor(i.level*100)}%`:`CLEAR`,r.on?2:+!!a.radar),m(`AIRFRAME`,t.dmg>.02?`DAMAGE ${u(t.dmg)}`:`SOUND`,t.dmg>.02?2:0),c(`SYSTEMS`,30,56,46),c(d.length?`CHECK `+d[0]:`ALL NORMAL`,1122,56,38,`right`,d.length?this.t%.8<.5?om:`#7a3a2a`:nm),e.strokeStyle=rm,e.lineWidth=3,e.beginPath(),e.moveTo(30,78),e.lineTo(1122,78),e.stroke(),r.on&&this.alarm()}},um=(e,t,n)=>Math.max(t,Math.min(n,e)),dm=(e,t,n)=>(n=um((n-e)/(t-e),0,1))*n*(3-2*n),fm=64,pm=.9,mm=25,hm=30,gm=62,_m=class{constructor(e){this.g=e,this.on=!1,this.t=0,this.next=0,this.root=new z,this.root.visible=!1,e.near.add(this.root),this.a=new I,this.b=new I,this.e=new I,this.up=new I(0,1,0),this.J=Array.from({length:4},()=>{let t=new di,n=[],r=new Float32Array(384),i=new Float32Array(384);for(let e=0;e<63;e++){let t=e*2;n.push(t,t+1,t+2,t+1,t+3,t+2)}t.setAttribute(`position`,new ni(r,3)),t.setAttribute(`aD`,new ni(i,3)),t.setIndex(n);let a=new H(t,new Et({transparent:!0,depthWrite:!1,side:2,uniforms:{uL:{value:0}},vertexShader:`attribute vec3 aD; varying vec3 v; void main(){ v=aD; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 v; uniform float uL; void main(){ gl_FragColor=vec4(vec3(.93,.96,1.)*uL,(1.-v.x*v.x)*v.z); }`}));a.frustumCulled=!1;let o=new mt(new vt({map:e.fx.dot.material.map,blending:2,depthWrite:!1,transparent:!0,fog:!1}));return this.root.add(a,o),a.layers.enable(4),o.layers.enable(4),{m:a,s:o,pos:r,dat:i,q:Array.from({length:fm},()=>new I),A:new Float32Array(fm)}})}get R(){return this.g.alert.on?800:300}get post(){return{...xf.known?{lat:xf.lat,lon:xf.lon}:xf.guess,R:this.R,sure:xf.known}}guard(e){let t=this.g,n=t.f;this.rest=Math.max(0,(this.rest||0)-e),!n.up||t.secret.lost?this.near=!1:(!this.told&&G(n,W)<700&&(this.told=!0,t.nav.dirty(),cf.sea!==!1&&t.msg(`Pass the carrier fighters, then turn`,9)),this.near=!!n.dive&&!t.stores.lure&&n.alt<62e3&&G(n,xf)<this.R,this.near&&(this.aim||(this.next=0,t.warp=1,t.audio.alarm(),t.msg(`Fighters below. Be ready to roll`,6)),this.aim=(this.aim||0)+e/28,this.aim>=1&&!this.rest&&!t.sam.on&&(this.aim=.01,this.rest=45,t.sam.launch(!0))))}get clear(){let e=this.g.f,t=this.post;for(let n=300;n<=1150;n+=85)if(G(np(e,e.hdg,n),t)<t.R+(t.sure?0:130))return!1;return!0}line(e,t){let n=this.g.f;return n.dive?this.near?[`Fighters: in reach`,t]:[`Fighters: out of reach`,e]:cf.sea!==!1&&G(n,W)>1200?[`Fighters: past the target`,t]:this.clear?[`Turn now: clear of fighters`,e]:[`Turn now: into fighters`,t]}start(){let e=this.g.f,t=2+Math.floor(Math.random()*3),n=Math.random()<.5?-1:1,r=6+Math.random()*3.5;this.on=!0,this.t=6,this.z=-e.v/1e3*33,this.n=t,this.hdg0=e.hdg,this.J.forEach((i,a)=>{i.x=n*(r+a*.9)*(t>3&&a>1?-1:1),i.dz=a*2.1-2,i.lag=a*1.4,i.top=Math.min(e.alt/1e3-9,20.5+Math.random()*3),i.w=Math.random()*6})}at(e,t,n){t=Math.max(0,t-e.lag);let r=Math.min(1,t/hm),i=7.5+(e.top-7.5)*(1-(1-r)**2),a=Math.max(0,t-hm),o=Math.sign(e.x);return n.set(e.x-o*(.2*Math.min(t,hm)*(1-.35*r)+.05*a)+(a?.1*Math.sin(a*1.7+e.w)*Math.min(1,a/6):0),i-.0049*a*a*.8,e.dz-.1*t)}update(e,t,n,r){let i=this.g,a=i.f,o=[`cruise`,`egress`].includes(i.phase)&&a.alt>26e3&&a.M>5&&!i.dead&&!i.secret.lost&&!i.kam;if(!this.on){if(!o)return;if(!(this.near||i.alert.on&&(i.radar||G(a,W)<900))){this.next=Math.max(this.next,i.t+9);return}i.t>this.next&&this.start();return}this.t+=e;let s=a.v/1e3;if(this.z+=s*e,!o||this.t>gm||this.z>95){this.on=this.root.visible=!1,this.next=i.t+45+Math.random()*50;return}let c=this.root,l=a.alt/1e3,{a:u,b:d,e:f}=this;c.visible=!0,c.position.copy(t),c.rotation.set(0,-this.hdg0,0),f.copy(n.position).sub(t).applyAxisAngle(this.up,this.hdg0),this.J.forEach((e,t)=>{if(!(e.m.visible=e.s.visible=t<this.n))return;for(let t=0;t<fm;t++){let n=this.t-t*pm,r=this.at(e,n,e.q[t]),i=t*pm,a=r.y;r.y-=l,r.z+=this.z,r.y-=(r.x*r.x+r.z*r.z)/12742;let o=r.length(),s=o>mm?mm/o:1;r.multiplyScalar(s*1e3),e.A[t]=n<e.lag?0:dm(0,3,i+.5)*(1-.72*dm(e.top-3.5,e.top-.3,a))*(n>hm+e.lag?.35+.3*Math.sin(n*5+e.w):1)*Math.exp(-i/60)*Math.exp(-o/170),e.dat[t*6+1]=s}for(let t=0;t<fm;t++){let n=e.q[t],r=e.dat[t*6+1];u.subVectors(e.q[Math.max(0,t-1)],e.q[Math.min(63,t+1)]),d.subVectors(n,f);let i=d.length();u.cross(d),u.lengthSq()<1e-6&&u.set(0,1,0),u.normalize().multiplyScalar(Math.max((20+t*pm*4.6)*r,i*.0011));for(let r=0;r<2;r++){let i=t*6+r*3,a=r?1:-1;e.pos[i]=n.x+u.x*a,e.pos[i+1]=n.y+u.y*a,e.pos[i+2]=n.z+u.z*a,e.dat[i]=a,e.dat[i+2]=e.A[t]}}for(let t=0;t<fm;t++)e.dat[t*6+1]=0;let n=e.m.geometry.attributes;n.position.needsUpdate=n.aD.needsUpdate=!0,e.m.material.uniforms.uL.value=.05+r*.95;let i=+(this.t-e.lag<28),a=d.subVectors(e.q[0],f).length();e.s.position.copy(e.q[0]),e.s.scale.setScalar(a*(i?.0055:.0035));let o=i?.8+.3*Math.random():.25*Math.max(0,Math.sin((this.t-e.lag)*9+e.w));e.s.material.color.setRGB(3.2,2,1.3).multiplyScalar(o)})}},vm=(e,t,n)=>Math.max(t,Math.min(n,e)),ym=4.5,bm=7e7,xm=class{constructor(e){this.g=e,this.want=this.k=1,this.x=this.y=0,this.ray=new rr,this.q=new en,this.e=new ut,this.fr=new ea,this.m=new ii,this.v=new I,this.b=new pr,this.next=0}scroll(e,t,n){let r=this.g.cam,i=this.want;this.want=vm(i*Math.exp(-e),1,ym),this.want<1.03&&(this.want=1);let a=Math.tan(this.f0??.56),o=e=>[Math.atan(t*a/e*r.aspect),Math.atan(n*a/e)],s=o(i),c=o(this.want);this.tx=(this.tx??0)-(s[0]-c[0]),this.ty=(this.ty??0)+(s[1]-c[1]),this.keep()}keep(){let e=Math.tan(this.f0??.56),t=this.g.cam.aspect,n=Math.atan(e*t)-Math.atan(e*t/this.want),r=Math.atan(e)-Math.atan(e/this.want);this.tx=vm(this.tx??0,-n,n),this.ty=vm(this.ty??0,-r,r)}drag(e,t){this.tx+=e,this.ty+=t,this.keep()}get on(){return this.want>1}off(){this.want=1,this.tx=this.ty=0}apply(e,t,n){this.f0=n*Math.PI/360;let r=1-Math.exp(-e*11);return this.k+=(this.want-this.k)*r,this.x+=((this.tx??0)-this.x)*r,this.y+=((this.ty??0)-this.y)*r,this.k<1.002&&!this.on?(this.k=1,this.x=this.y=0,n):(t.quaternion.multiply(this.q.setFromEuler(this.e.set(this.y,this.x,0,`YXZ`))),2*Math.atan(Math.tan(this.f0)/this.k)*180/Math.PI)}survey(e){let t=new Map,n=new I,r=new I,i=new I;return e.traverse(e=>{if(!e.isMesh||e.isInstancedMesh)return;let a=e.geometry,o=a.attributes.uv,s=a.attributes.position,c=a.index;if(!o)return;let l=[e.material].flat(),u=Array.isArray(e.material)&&a.groups.length?a.groups:[{start:0,count:(c??s).count,materialIndex:0}];for(let a of u){let u=l[a.materialIndex];for(let l of[`map`,`emissiveMap`]){let d=u?.[l];if(!d?.redo||d.repeat.x>1.01)continue;let f=0,p=0;for(let t=a.start;t<a.start+Math.min(a.count,6e3);t+=3){let[a,l,u]=[0,1,2].map(e=>c?c.getX(t+e):t+e),m=Math.abs((o.getX(l)-o.getX(a))*(o.getY(u)-o.getY(a))-(o.getX(u)-o.getX(a))*(o.getY(l)-o.getY(a)));if(m<=f)continue;n.fromBufferAttribute(s,a),r.fromBufferAttribute(s,l).sub(n),i.fromBufferAttribute(s,u).sub(n);let h=r.cross(i).length()*e.getWorldScale(n).x**2;h>1e-9&&(f=m,p=Math.sqrt(m*d.size0[0]*d.size0[1]/h))}if(p<900)continue;let m=t.get(d)??{t:d,den:p,k:1,at:[]};m.den=Math.min(m.den,p),m.at.push(e),t.set(d,m)}}}),[...t.values()]}sharpen(e,t,n){if(this.k<1.25||Math.abs(this.k-this.want)>.12||e<this.next)return;this.next=e+.07,this.list??=this.survey(t);let r=this.g.cam,i=innerHeight*n/(2*Math.tan(r.fov*Math.PI/360));r.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.m.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),pi,r.reversedDepth);let a=this.v.setFromMatrixPosition(r.matrixWorld),o=null,s=0,c=0;for(let e of this.list){c+=e.t.size0[0]*e.t.size0[1]*e.k*e.k,e.seen=!1;for(let t of e.at){let n=!0;for(let e=t;e&&n;e=e.parent)n=e.visible;if(!n||(t.geometry.boundingBox??t.geometry.computeBoundingBox(),this.b.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld),!this.fr.intersectsBox(this.b)))continue;e.seen=!0;let r=i/Math.max(.22,this.b.distanceToPoint(a))/e.den,c=Math.min(r<1.2?1:r<2.1?2:3,Math.floor(8192/Math.max(...e.t.size0)*2)/2);c>e.k&&c/e.k>s&&(s=c/e.k,o=e,this.q1=c)}}if(!o)return;for(;this.q1-1>o.k&&c+o.t.size0[0]*o.t.size0[1]*(this.q1**2-o.k**2)>bm;)this.q1--;let l=o.t.size0[0]*o.t.size0[1]*(this.q1**2-o.k**2);if(c+l>bm){let e=this.list.filter(e=>e.k>1&&!e.seen).sort((e,t)=>t.k*t.t.size0[0]-e.k*e.t.size0[0])[0];e&&(e.k=1,e.t.redo(1));return}let u=performance.now();o.t.redo(o.k=this.q1),this.ms=Math.max(this.ms??0,performance.now()-u)}},Sm=cf.layers,Cm=e=>{let t=String(e);return/[.e]/.test(t)?t:t+`.0`},wm=e=>e.map(Cm).join(`, `),Tm=ep(W.lat,W.lon),Em=W.lat*Math.PI/180,eh=Sm.wide,th=2**eh.z,nh=[((W.lon+180)/360*th-eh.x)/eh.n,((1-Math.asinh(Math.tan(Em))/Math.PI)/2*th-eh.y)/eh.n],rh=[`mid`,...cf.lay],ih={AT:Tf(W.lat,W.lon,1630976e3).map(Math.round).join(`, `),EAST:wm(Tm.e),NORTH:wm(Tm.s.map(e=>-e)),UP:wm(Tm.u),SIN:Cm(Math.sin(Em)),COS:Cm(Math.cos(Em)),TAN:Cm(Math.tan(Em)),SEC:Cm(1/Math.cos(Em)),REACH:Cm(Math.ceil(40075016*Math.cos(Em)/th*eh.n*.5*1.55)),UV:wm(nh),TURN:Cm(th/eh.n/2/Math.PI),RECTS:rh.map(e=>{let t=Sm[e],n=th/2**t.z;return`vec3f(${wm([(t.x*n-eh.x)/eh.n,(t.y*n-eh.y)/eh.n,t.n*n/eh.n])})`}).join(`, `)},ah=cf.layers,oh=`
precision highp float;
const float R=6371.; const vec3 BR=vec3(5.8e-3,13.5e-3,33.1e-3); const vec3 BO=vec3(2.0e-3,2.6e-3,.2e-3)*.55; const float BM=2.6e-3;
uniform vec3 uSun; uniform float uH; uniform float uTime;
float chap(float X,float h,float cz){ float c=sqrt(X+h);
  if(cz>=0.) return c/(c*cz+1.)*exp(-h);
  float x0=sqrt(max(0.,1.-cz*cz))*(X+h); return max(0.,2.*sqrt(x0)*exp(min(X-x0,30.))-c/(1.-c*cz)*exp(-h)); }
vec3 sunT(float h,float mu){ h=max(h,0.); float r=chap(R/8.,h/8.,mu)*8., m=chap(R/1.3,h/1.3,mu)*1.3; return exp(-min((BR+BO)*r+BM*1.1*m,vec3(60.))); }
uniform vec3 uMoon; vec3 moon(vec3 n,float h){ return vec3(.52,.72,1.)*max(dot(n,uMoon),0.)*sunT(h,uMoon.y/max(length(uMoon),1e-4)); }
float altAt(vec3 d,float t){ float r=R+uH; return (2.*r*d.y*t+t*t+uH*(2.*R+uH))/(sqrt(r*r+2.*r*d.y*t+t*t)+R); }
float hitR(vec3 d,float hs){ float r=R+uH,b=r*d.y,c=(uH-hs)*(2.*R+uH+hs),D=b*b-c; if(D<0.||b>0.&&c>0.) return -1.; if(c>0.) return c/(-b+sqrt(D)); return -b+sqrt(D); }
vec3 scatter(vec3 d,float tmax,out vec3 T){
  float r=R+uH; vec3 L=vec3(0.),od=vec3(0.); const int N=14; float mu=dot(d,uSun);
  float pr=.0597*(1.+mu*mu), g=.78, pm=.1194*(1.-g*g)*(1.+mu*mu)/((2.+g*g)*pow(1.+g*g-2.*g*mu,1.5)); float a=0.;
  for(int i=0;i<N;i++){ float u=float(i+1)/float(N), b=tmax*u*u, t=.5*(a+b), dt=b-a; a=b;
    float h=max(altAt(d,t),0.); vec3 up=(vec3(0.,r,0.)+d*t)/(R+h); float muS=dot(up,uSun);
    float dr=exp(-h/8.)*dt, dm=exp(-h/1.3)*dt; vec3 e=(BR+BO)*dr+BM*1.1*dm; vec3 Tr=exp(-od-.5*e);
    vec3 s=sunT(h,muS); L+=Tr*(s*(BR*dr*pr+BM*dm*pm)+BR*dr*.016*smoothstep(-.12,.25,muS)); od+=e; }
  T=exp(-od); return L*14.; }
float h13(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p,int o){ float s=0.,a=.5; for(int i=0;i<o;i++){ s+=a*n3(p); p=p*2.03+7.1; a*=.5; } return s; }
`,sh=`
#ifdef USE_REVERSED_DEPTH_BUFFER
#define FARZ 0.
#else
#define FARZ 1.
#endif
`,ch=sh+`varying vec3 vD; uniform mat4 uInv; void main(){ vec4 p=uInv*vec4(position.xy,1.,1.); vD=p.xyz; gl_Position=vec4(position.xy,FARZ,1.); }`,lh=`uniform vec3 uTgt; uniform vec4 uBolt; uniform float uVol;
float cover(vec3 p,int o){ float clr=smoothstep(.085,.04,distance(p,uTgt)); float bs=smoothstep(.20,.07,distance(p,vec3(.3107,.6343,.7083)));
  float w=fbm(p*9.,3); float c=fbm(p*vec3(38.)+w*4.,o); return smoothstep(.665-.385*bs,.90-.32*bs,c+.10*w)*(1.-clr*.985); }
vec3 cloudLight(vec3 nc,float hc,float c,float sh,vec3 sky){ float muc=dot(nc,uSun); vec3 cl=vec3(.78)*(sunT(hc,muc)*(max(muc,0.)*2.6+.12*smoothstep(-.05,.1,muc))*(1.-.35*sh)+sky*2.6+moon(nc,hc)*(.05+.17*c*c)+vec3(.0085,.0115,.017)*(.25+1.3*c*c));
  if(uBolt.w>.004){ vec2 q=(nc.xz*R-uBolt.xy)/uBolt.z; cl+=vec3(.42,.54,1.)*uBolt.w*exp(-dot(q,q))*(.12+.5*c*c); } return cl; }
`,uh=`uniform vec3 uBeam; float echo(vec3 al,vec3 n,vec3 up,float water,float km){ float l=dot(al,vec3(.3,.59,.11)),mx=max(al.r,max(al.g,al.b)),sat=(mx-min(al.r,min(al.g,al.b)))/(mx+1e-4); float town=smoothstep(.55,.12,sat)*smoothstep(.035,.13,l)*smoothstep(1.1,.5,km); float f=dot(n,uBeam)/max(.08,dot(up,uBeam)); float s=(.10+.55*min(l,.25)+.62*town)*pow(clamp(f,0.,3.),1.7); return mix(s,.012,water); }
`,dh=uh+oh+lh+`
varying vec3 vD; uniform mat3 uE; uniform sampler2D tDay,tNight; uniform float uPx; uniform float uSunDisk;
float fade(float px,float w){ return clamp(1.-px/w,0.,1.); }
vec2 ll(vec3 p){ return vec2(atan(p.y,p.x)/6.2831853+.5, asin(clamp(p.z,-1.,1.))/3.14159265+.5); }
vec3 stars(vec3 d){ vec3 c=vec3(0.); for(int k=0;k<2;k++){ float s=k==0?190.:75.; vec3 p=d*s,i=floor(p); float h=h13(i+float(k)*17.);
    if(h>.982){ vec3 o=vec3(h13(i+3.),h13(i+5.),h13(i+9.))*.6+.2; float r=length(p-i-o); float m=pow(h13(i+1.),6.)*3.+.12; c+=mix(vec3(1.,.8,.6),vec3(.7,.85,1.),h13(i+2.))*m*smoothstep(.16,.0,r); } }
  float b=exp(-pow(dot(d,normalize(vec3(.45,.2,.87)))*3.4,2.)); c+=vec3(.5,.55,.7)*b*pow(fbm(d*7.,5),2.6)*.11; return c; }
vec3 aurora(vec3 d,vec2 fc){ float dip=sqrt(2.*uH/R); if(uE[1].z<.62||d.y<-dip-.002) return vec3(0.); float a=hitR(d,96.),b=hitR(d,240.); if(a<0.) return vec3(0.); vec3 L=vec3(0.);
  b=min(b,a+900.); const int N=30; float j=fract(52.98*fract(dot(fc,vec2(.0671,.00584)))); float r=R+uH;
  for(int i=0;i<N;i++){ float f=(float(i)+j)/float(N); float t=mix(a,b,f*f); float h=altAt(d,t); vec3 p=uE*((vec3(0.,r,0.)+d*t)/(R+h));
    float ml=dot(p,vec3(.0510,-.1570,.9863)); float band=exp(-pow((ml-.925)/.045,2.));
    vec3 q=p*vec3(25.); q+=2.6*vec3(n3(p*30.+uTime*.02),n3(p*30.+9.),n3(p*24.-uTime*.015)); float w=n3(q+uTime*.03); float c=pow(max(0.,1.-abs(w-.5)*4.6),5.);
    c*=.35+.65*n3(p*420.+uTime*.25); float v=smoothstep(96.,108.,h)*exp(-(h-104.)/38.);
    vec3 col=mix(vec3(.08,1.,.42),vec3(.75,.12,.35),smoothstep(125.,200.,h)); L+=col*c*v*band*(2.*f+.3); }
  return L*(b-a)/float(N)*.0013*smoothstep(-dip,-dip+.03+dip*.5,d.y); }
void main(){ vec3 d=normalize(vD); float ts=hitR(d,0.); bool g=d.y<0.&&ts>0.; float r=R+uH; vec3 col=vec3(0.); float tm=ts; 
  float ta=hitR(d,100.); vec3 T; float day=smoothstep(-.12,.02,uSun.y);
  if(!g){ vec3 e=uE*d; vec3 S=scatter(d,ta,T); col=(stars(e)*1.2*(1.-.97*smoothstep(-.02,.1,uSun.y))+aurora(d,gl_FragCoord.xy)*(1.-day))*T+S;
    float m=dot(d,uSun); col+=uSunDisk*T*vec3(1.,.95,.88)*(smoothstep(.99996,.99998,m)*900.+pow(max(m,0.),3000.)*14.+pow(max(m,0.),200.)*.5);
    float ml=length(uMoon); if(ml>0.){ vec3 q=uMoon/ml; float mm=dot(d,q); vec3 o=(d-q*mm)/.0082; float z=1.-dot(o,o); col+=T*vec3(.75,.85,1.)*ml*(pow(max(mm,0.),900.)*.10+pow(max(mm,0.),60.)*.012)*uSunDisk; if(mm>0.&&z>0.) col+=uSunDisk*T*vec3(1.,.97,.9)*ml*5.*smoothstep(0.,.25,dot(o-q*sqrt(z),uSun))*(.7+.5*n3(o*3.+7.))*smoothstep(0.,.12,z); } }
  else { vec3 n=(vec3(0.,r,0.)+d*ts)/R; vec3 e=normalize(uE*n); float px=ts*uPx/max(.05,-dot(d,n)); float lod=log2(max(px/7.4,1.)); vec2 uv=ll(e);
    vec3 al=pow(textureLod(tDay,uv,lod).rgb,vec3(2.2)); float ocean=smoothstep(.006,.0004,al.r+.6*al.g-.9*al.b); 
    float det=fade(px,1.6)*(fbm(e*2600.,4)-.47)+fade(px,12.)*(fbm(e*420.,4)-.47); al*=1.+det*mix(1.3,.25,ocean); al=mix(al,vec3(.42,.47,.52)*(1.+det*.8),ocean*smoothstep(.925,.95,e.z));
    if(uBeam.y>0.){ gl_FragColor=vec4(vec3(echo(al,n,n,ocean,0.)),1.); return; }
    float mu=dot(n,uSun); vec3 sT=sunT(0.,mu); vec3 sky=vec3(.05,.085,.15)*smoothstep(-.1,.4,mu);
    vec3 s=al*(sT*max(mu,0.)*3.1+sky*2.2+moon(n,0.)+vec3(.006,.008,.012));
    vec3 hv=normalize(uSun-d); s+=ocean*sT*pow(max(dot(n,hv),0.),260.)*2.5;
    s+=pow(textureLod(tNight,uv,lod+.0).rgb,vec3(2.4))*vec3(1.,.72,.4)*.55*smoothstep(.02,-.1,mu);
    float hc=min(3.2,uH-.9); float tc=hitR(d,hc); 
    if(uVol<.5&&tc>0.&&hc>.1){ vec3 nc=(vec3(0.,r,0.)+d*tc)/(R+hc); vec3 ec=normalize(uE*nc); float pc=tc*uPx/max(.05,-dot(d,nc)); int o=pc<.3?8:pc<2.?6:4; float c=cover(ec,o); float muc=dot(nc,uSun);
      float sh=cover(normalize(ec+uE*(uSun-nc*muc)*.0011),4); s*=1.-.45*sh*step(0.,mu);
      if(uH<14.){ c=mix(c,smoothstep(.2,.6,c+.35*fbm(ec*5200.,4)),fade(pc,.4)); }
      vec3 cl=cloudLight(nc,hc,c,sh,sky);
      s=mix(s,cl,clamp(c*1.05,0.,.97)); tm=mix(ts,tc,c); }
    vec3 S=scatter(d,tm,T); col=s*T+S; }
  gl_FragColor=vec4(max(col,0.),1.); }`,fh=`precision highp float; varying vec3 vD; uniform vec3 uFog; uniform float uTime,uAlt,uFlash,uDark,uRed; uniform vec4 uSat;
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<6;i++){ s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec2 p=d.xz/(y+.09)*(1.-uAlt*.35); float c=fb(p*.75+uTime*.012+fb(p*1.4)*.9); float w=smoothstep(.0,.3,y);
  vec3 hz=uFog*(1.+1.3*exp(-y*9.)*(.6+.4*smoothstep(-.6,.9,d.x)));
  vec3 cl=mix(vec3(.0018,.0024,.0036),vec3(.021,.0155,.0115),smoothstep(.3,.8,c)); cl+=vec3(.034,.016,.005)*exp(-dot(p,p)*.10)*smoothstep(.25,.75,c);
  cl+=vec3(.006,.016,.022)*smoothstep(.2,-.9,d.z)*exp(-y*5.); cl+=uFlash*vec3(.25,.3,.45)*smoothstep(.35,.7,c)*exp(-pow((d.x+.7)*2.2,2.)-y*3.);
  // the lamps out: cloud in moonlight only, stars in the gaps, and what is passing over
  if(uDark>.001){ float th=smoothstep(.34,.60,c); vec3 n=mix(vec3(.0009,.0014,.0028),vec3(.0076,.0100,.0150),smoothstep(.38,.85,c)); vec3 q=d*150.,i=floor(q); float s=h2(i.xy+i.z*37.);
    if(s>.985){ vec3 o=vec3(h2(i.yz+3.),h2(i.zx+5.),h2(i.xy+9.))*.5+.25; n+=mix(vec3(1.,.82,.62),vec3(.7,.85,1.),h2(i.xz+1.))*(.05+.9*pow(h2(i.zy+7.),5.))*smoothstep(.26,.0,length(q-i-o))*(1.-th); }
    cl=mix(cl,n,uDark); if(uSat.w>0.){ float a=length(d-uSat.xyz); cl+=uSat.w*mix(vec3(.92,.97,1.),vec3(1.,.42,.16),uRed)*(smoothstep(.0034,.0012,a)*2.6*(1.-.80*th)+(.050*exp(-a*150.)+.006*exp(-a*26.))*(.6+.8*th)); } }
  gl_FragColor=vec4(mix(hz,cl,w),1.); }`,ph=`attribute vec2 muv; varying vec2 vUv; varying vec3 vP,vN; void main(){ vUv=muv; vec4 p=modelViewMatrix*vec4(position,1.); vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*p; }`,mh=uh+`uniform sampler2D tSh;
vec3 land(vec3 c,vec3 n,vec3 P,vec2 m,vec3 glow){ vec3 d=normalize(P),al=pow(c,vec3(2.2))*1.25; al/=1.+max(dot(al,vec3(.3,.59,.11))-.16,0.)*2.1; float nl=max(dot(n,uSun),0.); vec3 up=normalize(P+vec3(0.,R+uH,0.)); float mu=dot(up,uSun); vec3 sT=sunT(.2,mu); vec2 me=min(m,1.-m); float sh=mix(1.,texture2D(tSh,m).r,smoothstep(0.,.1,min(me.x,me.y)));
  float water=smoothstep(.05,.0,al.r-al.b*.75)*smoothstep(.09,.03,al.g);
  if(uBeam.y>0.) return vec3(echo(al,n,up,water,length(P+vec3(0.,R+uH,0.))-R));
  vec3 s=al*(sT*mix(nl,sqrt(max(mu,0.)),.45)*mix(.3,1.,sh)*3.6+vec3(.07,.10,.16)*2.*smoothstep(-.1,.3,mu)+moon(up,.2)*1.25*min(2.4,pow(max(dot(n,uMoon),0.)/max(dot(up,uMoon),1e-5),2.6))+vec3(.006,.008,.012));
  s+=water*sT*pow(max(dot(up,normalize(uSun-d)),0.),180.)*1.6; s+=water*moon(up,.2)*pow(max(dot(up,normalize(uMoon/max(length(uMoon),1e-4)-d)),0.),120.)*2.5; s+=glow; vec3 T; vec3 S=scatter(d,length(P),T); return s*T+S; }
`,hh=oh+mh+`uniform float uK; varying vec2 vUv; varying vec3 vP,vN; uniform sampler2D tL[7]; uniform vec4 uR[7];
void lay(inout vec3 c,sampler2D t,vec4 r,float f){ vec2 u=(vUv-r.xy)/r.zw; vec2 gx=dFdx(vUv)/r.zw*vec2(1.,-1.),gy=dFdy(vUv)/r.zw*vec2(1.,-1.); vec2 e=min(u,1.-u); float a=smoothstep(0.,f,min(e.x,e.y)+(f>.01?.018*(sin(u.x*41.+sin(u.y*23.)*2.)+sin(u.y*37.+sin(u.x*29.)*2.)-2.):0.)); if(a>0.) c=mix(c,textureGrad(t,vec2(u.x,1.-u.y),gx,gy).rgb,a); }
void main(){ vec3 c=vec3(0.); lay(c,tL[0],uR[0],.0001); lay(c,tL[1],uR[1],.2); lay(c,tL[2],uR[2],.14); lay(c,tL[3],uR[3],.14); lay(c,tL[4],uR[4],.14); lay(c,tL[5],uR[5],.14); lay(c,tL[6],uR[6],.14);
  vec2 e=min(vUv,1.-vUv); gl_FragColor=vec4(land(c,normalize(vN),vP,vUv,vec3(0.)),smoothstep(.0,.13,min(e.x,e.y))*uK); }`,gh=sh+`varying vec3 vD; varying vec2 v; uniform mat4 uInv; void main(){ vec4 p=uInv*vec4(position.xy,1.,1.); vD=p.xyz; v=position.xy*.5+.5; gl_Position=vec4(position.xy,FARZ,1.); }`,_h=oh+mh+lh+`varying vec3 vD; varying vec2 v; uniform mat3 uE; uniform sampler2D tM,tW,tNight; uniform float uK,uPx; uniform vec2 uM; uniform vec3 uAh;
void main(){ vec3 d=normalize(vD); if(d.y>.0&&uH>6.) discard; vec2 q=vec2(v.x,1.-v.y)*uM-.5; ivec2 i=ivec2(floor(q)),mx=ivec2(uM)-1,W=ivec2(int(uM.x),0); vec2 f=fract(q); vec3 c=vec3(0.),n=vec3(0.); float l=0.,a=0.,near=2.; float k[4]; ivec2 p[4]; float w[4];
  for(int j=0;j<4;j++){ ivec2 o=ivec2(j&1,j>>1); p[j]=clamp(i+o,ivec2(0),mx); vec4 x=texelFetch(tM,p[j]+W,0); k[j]=x.b>.5?(x.r*65280.+x.g*255.)/65535.:2.; near=min(near,k[j]); w[j]=(o.x==1?f.x:1.-f.x)*(o.y==1?f.y:1.-f.y); }
  if(near>1.5) discard; float cov=0.; for(int j=0;j<4;j++){ if(k[j]>1.5) continue; cov+=w[j]; float g=(w[j]+1e-4)*step(k[j]-near,.004); vec3 x=texelFetch(tM,p[j],0).rgb; c+=x*x*g; n+=(texelFetch(tM,p[j]+2*W,0).rgb*2.-1.)*g; l+=k[j]*g; a+=g; }
  float z=exp2(l/a*24.)*.001; vec3 P=d*(z/max(dot(d,uAh),.05)); vec3 e=normalize(uE*(P+vec3(0.,R+uH,0.)));
  vec2 m=vec2(${ih.UV})+vec2(atan(e.y,e.x)-(LON0),-(asinh(e.z/length(e.xy))-(MER0)))*${ih.TURN}; vec2 b=min(m,1.-m); float al=mix(1.-uK,1.,smoothstep(0.,.13,min(b.x,b.y)))*cov; if(al<=0.) discard;
  vec3 up=normalize(P+vec3(0.,R+uH,0.)); float mu=dot(up,uSun),D=length(P); vec3 glow=vec3(0.); if(mu<.02) glow=pow(textureLod(tNight,vec2(atan(e.y,e.x)/6.2831853+.5,asin(clamp(e.z,-1.,1.))/3.14159265+.5),log2(max(D*uPx/max(.05,-dot(d,up))/11.,1.))).rgb,vec3(2.4))*vec3(1.,.72,.4)*.55*smoothstep(.02,-.1,mu);
  vec3 L=land(pow(c/a,vec3(1./2.2)),normalize(n*uE),P,m,glow); if(uBeam.y>0.){ gl_FragColor=vec4(L,al); return; }
  // the same clouds as over the plain map lie over it
  float hc=min(3.2,uH-.9),tc=hitR(d,hc); if(uVol<.5&&tc>0.&&tc<D){ vec3 nc=(vec3(0.,R+uH,0.)+d*tc)/(R+hc),ec=normalize(uE*nc); float pc=tc*uPx/max(.05,-dot(d,nc)); float cc=cover(ec,pc<.3?8:pc<2.?6:4);
    if(uH<14.) cc=mix(cc,smoothstep(.2,.6,cc+.35*fbm(ec*5200.,4)),clamp(1.-pc/.4,0.,1.)); if(cc>.004){ vec3 sky=vec3(.05,.085,.15)*smoothstep(-.1,.4,dot(nc,uSun)),T; vec3 S=scatter(d,tc,T); L=mix(L,cloudLight(nc,hc,cc,.3,sky)*T+S,clamp(cc*1.05,0.,.97)); } }
  gl_FragColor=vec4(L,al); }`.replace(`LON0`,(W.lon*Math.PI/180).toFixed(9)).replace(`MER0`,Math.asinh(Math.tan(W.lat*Math.PI/180)).toFixed(9)),vh=.17,yh=class{constructor(e){this.renderer=e,this.scene=new Si,this.mode=`ground`,this.cam=new bn(60,1,.5,6e3),this.u={uSun:{value:new I(0,-1,0)},uH:{value:5},uTime:{value:0},uInv:{value:new ii},uE:{value:new vn},tDay:{value:null},tNight:{value:null},uPx:{value:.001},uSunDisk:{value:1},uTgt:{value:new I(...Tf(W.lat,W.lon))},uBeam:{value:new I},uMoon:{value:new I},uDark:{value:0},uRed:{value:0},uSat:{value:new er(0,1,0,0)},uFog:{value:new V},uAlt:{value:0},uFlash:{value:0},uBolt:{value:new er(0,0,5,0)},uVol:{value:0},tSh:{value:new et(new Uint8Array([255,255,255,255]),1,1)},uK:{value:1},tM:{value:null},tW:{value:null},uM:{value:new yt(1,1)},uAh:{value:new I}},this.u.tSh.value.needsUpdate=!0;let t=new wt(2,2),n=e=>{let n=new H(t,new Et({vertexShader:ch,fragmentShader:e,uniforms:this.u,depthWrite:!1}));return n.frustumCulled=!1,n.renderOrder=-10,this.scene.add(n),n};this.sky=n(fh),this.earth=n(dh),this.B=ep(45,63),this.sunLocal=new I(0,-1,0)}useLow(e){this.blit||(this.blit=new H(this.earth.geometry,new Et({vertexShader:sh+`varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,FARZ,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D t; void main(){ gl_FragColor=vec4(texture2D(t,v).rgb,1.); }`,uniforms:{t:{value:null}},depthWrite:!1})),this.blit.frustumCulled=!1,this.blit.renderOrder=-10,this.scene.add(this.blit)),this.blit.material.uniforms.t.value=e,this.blit.visible=!!e,this.earth.visible=!e&&this.mode===`high`}load(e){return this.loading??=this.fetchAll(e)}async fetchAll(e){let t=[`wide`,`mid`,...cf.lay],n=`./`+cf.dir,r=e=>e===`earth.webp`||e===`night.webp`,i={"wide.webp":2.9,"mid.webp":2.1,...Object.fromEntries(cf.lay.map(e=>[e+`.webp`,2.3])),"earth.webp":1.1,"elev.bin":2.1,"night.webp":.3},a=Object.values(i).reduce((e,t)=>e+t),o={},s=(t,n)=>{o[t]=Math.min(1,n);let r=0;for(let e in o)r+=o[e]*i[e];e(r/a)},c=async e=>{let t=await fetch((r(e)?`./geo/`:n)+e);if(!t.ok)throw Error(`${e}: ${t.status}`);let a=+t.headers.get(`content-length`)||i[e]*1e6,o=t.body.getReader(),c=[],l=0;for(;;){let{done:t,value:n}=await o.read();if(t)break;c.push(n),l+=n.length,s(e,l/a*.99)}return s(e,1),new Blob(c,{type:t.headers.get(`content-type`)||``})},l=async e=>{let t=await createImageBitmap(await c(e),{imageOrientation:`flipY`,colorSpaceConversion:`none`}),n=new rt(t);return n.flipY=!1,n.needsUpdate=!0,n.onUpdate=()=>{t.close(),n.onUpdate=null},n.anisotropy=16,n.colorSpace=``,n},[u,d,f,...p]=await Promise.all([l(`earth.webp`),l(`night.webp`),c(`elev.bin`).then(e=>e.arrayBuffer()),...t.map(e=>l(e+`.webp`))]);await this.built;for(let e of[u,d])e.wrapS=ur;this.u.tDay.value=u,this.u.tNight.value=d;let m=ah.wide,h=2**m.z,g=t.map(e=>{let t=ah[e],n=h/2**t.z;return new er((t.x*n-m.x)/m.n,(t.y*n-m.y)/m.n,t.n*n/m.n,t.n*n/m.n)}),_=new Int16Array(f),v=1024,y=new Float32Array(147e4),b=new Float32Array(98e4),x=new Uint32Array(699**2*6),S=ep(W.lat,W.lon),C=Tf(W.lat,W.lon,lf),w=0,T=()=>new Promise(e=>setTimeout(e,12));for(let e=0;e<700;e++){e%20==19&&await T();for(let t=0;t<700;t++){let n=t/699,r=e/699,i=(m.x+n*m.n)/h*360-180,a=Tf(Math.atan(Math.sinh(Math.PI*(1-2*(m.y+r*m.n)/h)))*180/Math.PI,i,lf+_[Math.min(1023,r*v|0)*v+Math.min(1023,n*v|0)]/1e3).map((e,t)=>e-C[t]),o=e*700+t;y[o*3]=Ef(a,S.e),y[o*3+1]=Ef(a,S.u),y[o*3+2]=Ef(a,S.s),b[o*2]=n,b[o*2+1]=r,t<699&&e<699&&(x[w++]=o,x[w++]=o+700,x[w++]=o+1,x[w++]=o+1,x[w++]=o+700,x[w++]=o+700+1)}}let E=new di;E.setAttribute(`position`,new ni(y,3)),E.setAttribute(`muv`,new ni(b,2)),E.setIndex(new ni(x,1)),E.computeVertexNormals(),this.terr=new H(E,new Et({vertexShader:ph,fragmentShader:hh,transparent:!0,uniforms:{uSun:this.u.uSun,uH:this.u.uH,uTime:this.u.uTime,uBeam:this.u.uBeam,uMoon:this.u.uMoon,tSh:this.u.tSh,uK:this.u.uK,tL:{value:p},uR:{value:g}}})),this.terr.frustumCulled=!1,this.terr.matrixAutoUpdate=!1,this.terr.visible=!1,this.scene.add(this.terr),this.O=S,this.o=C,this.H=_,this.u.tW.value=p[0],this.splats=new H(this.earth.geometry,new Et({vertexShader:gh,fragmentShader:_h,uniforms:this.u,transparent:!0,depthWrite:!1})),this.splats.frustumCulled=!1,this.splats.renderOrder=-5,this.splats.visible=!1,this.scene.add(this.splats),this.dress?.(!0);for(let e of[u,d,...p])await T(),this.renderer.initTexture(e);this.done=!0}setPos(e,t,n,r){this.ms=r;let i=this.B=ep(e,t);this.u.uE.value.set(i.e[0],i.u[0],i.s[0],i.e[1],i.u[1],i.s[1],i.e[2],i.u[2],i.s[2]),this.sunLocal.copy(op(ip(r),i)),this.u.uSun.value.copy(this.sunLocal);{let e=Math.max(0,Math.min(1,(.02-this.sunLocal.y)/.14));this.moonLocal=op(ap(r),i),this.moonK=e*e*(3-2*e)*Math.max(0,Math.min(1,this.moonLocal.y*8)),this.u.uMoon.value.copy(this.moonLocal).multiplyScalar(Math.max(1e-5,vh*e*e*(3-2*e)))}if(this.u.uH.value=Math.max(n,this.deep&&!this.home&&!this.below?.03:1),this.terr){let e=Ef(i.u,this.O.u);if(this.terr.visible=this.mode===`high`&&!this.home&&!this.below&&e>Math.cos(1300/6371),this.terr.visible){let e=e=>op(e,i),t=e(this.o);t.y-=lf+n,this.terr.matrix.makeBasis(e(this.O.e),e(this.O.u),e(this.O.s)).setPosition(t),this.terr.matrixWorldNeedsUpdate=!0}}}shade(){let e=1024,t=this.H,n=new Float32Array(e*e),r=new Uint8Array(e*e),i=op(ip(this.ms),this.O),a=Math.hypot(i.x,i.z),o=40075016/2**ah.wide.z*ah.wide.n/e*Math.cos(W.lat*Math.PI/180);if(i.y<=.01)return;let s=i.x/a,c=i.z/a,l=Math.max(Math.abs(s),Math.abs(c)),u=o/l*i.y/a,d=Math.abs(c)>=Math.abs(s);s/=l,c/=l;let f=(d?c:s)>0?-1:1,p=d?s:c;for(let i=0,a=f>0?0:1023;i<e;i++,a+=f)for(let o=0;o<e;o++){let s=d?a*e+o:o*e+a,c=t[s],l=0;if(i){let t=o+p,r=Math.floor(t),i=t-r,s=t=>t<0||t>=e?0:n[d?(a-f)*e+t:t*e+a-f];l=s(r)*(1-i)+s(r+1)*i-u}n[s]=Math.max(c,l),r[s]=255*(1-Math.min(1,Math.max(0,l-c)/70))}let m=new et(r,e,e,oi);m.minFilter=m.magFilter=tr,m.needsUpdate=!0,this.u.tSh.value.dispose(),this.u.tSh.value=m}async splat(){if(!this.moteState){this.moteState=`loading`;try{if(!navigator.gpu||/nosplat/.test(location.search))return this.moteState=`none`;let{openMote:e}=await h(async()=>{let{openMote:e}=await import(`./view-D6DRlu-Q.js`);return{openMote:e}},[],import.meta.url);this.mote=await e(`./`+cf.dir,this.moteRoom??.8,e=>{console.warn(`mote:`,e),this.moteState=`failed`});let t=this.mote.canvas,n=this.moteTex=new rt(t);n.colorSpace=``,n.flipY=!1,n.generateMipmaps=!1,n.minFilter=n.magFilter=Tr,this.u.tM.value=n,this.moteState===`loading`&&(this.moteState=`on`)}catch(e){console.warn(`mote:`,e.message),this.moteState=`none`}}}closeSplats(){this.mote?.close(),this.moteTex?.dispose(),this.mote=this.moteTex=this.u.tM.value=this.moteState=null,this.moteK=0}drawSplats(e,t,n,r){if(this.home||this.below)return;if(this.moteState!==`on`||this.mode!==`high`||this.mote.lost){this.moteK=0;return}let i=this.mote,a=this.B,o=(lf+this.u.uH.value)*1e3,s=r?1:Math.min(1,Math.sqrt((this.moteCap??16e5)/(t*n)));t=Math.round(t*s),n=Math.round(n*s),(i.width!==t||i.height!==n)&&(i.resize(t,n),this.moteTex.dispose());let c=(t,n,r)=>{let i=new I(t,n,r).applyQuaternion(e.quaternion);return[0,1,2].map(e=>a.e[e]*i.x+a.u[e]*i.y+a.s[e]*i.z)},l=a.u.map(e=>e*o),u=performance.now(),d=(u-(this.moteT??u))/1e3,f=[0,0,0];this.moteEye&&d>.001&&d<.5&&(f=l.map((e,t)=>(e-this.moteEye[t])/d)),Math.hypot(...f)>6e4&&(f=[0,0,0]),r||(this.moteEye=l,this.moteT=u),i.frame({eye:l,right:c(1,0,0),up:c(0,1,0),ahead:c(0,0,-1),fov:e.fov*Math.PI/180},f,Math.max(500,this.u.uH.value*1e3),!!this.moteWatch,r),this.moteTex.needsUpdate=!0,this.u.uM.value.set(t,n),this.u.uAh.value.set(0,0,-1).applyQuaternion(e.quaternion),r||(this.moteK=Math.max(0,Math.min(1,(this.moteK||0)+(i.drawn.pages&&i.settled>.8?1:i.settled<.45?-1:0)*Math.min(d,.1)*1.4))),(this.moteK>0||this.moteForce)&&(this.splats.visible=!0,this.u.uK.value=1-(this.moteForce?1:this.moteK),this.terrWas=this.terr.visible,this.u.uK.value<=0&&(this.terr.visible=!1),this.splatted=!0)}unsplat(){this.splatted&&(this.splatted=!1,this.splats.visible=!1,this.terr.visible=this.terrWas,this.u.uK.value=1)}setMode(e){this.mode=e,this.sky.visible=e===`ground`,this.earth.visible=e===`high`,e===`ground`&&this.terr&&(this.terr.visible=!1)}sync(e,t){let n=this.cam;n.fov=e.fov,n.aspect=e.aspect,n.updateProjectionMatrix(),n.position.set(0,0,0),e.getWorldQuaternion(n.quaternion),n.updateMatrixWorld(!0),this.prep(n,t)}prep(e,t){let n=new ii().makeRotationFromQuaternion(e.quaternion);this.u.uInv.value.copy(n).multiply(e.projectionMatrixInverse),this.u.uPx.value=2*Math.tan(e.fov*Math.PI/360)/t}sunColor(e){let t=this.sunLocal.y,n=((e,t,n)=>{let r=Math.sqrt(e+t);if(n>=0)return r/(r*n+1)*Math.exp(-t);let i=Math.sqrt(1-n*n)*(e+t);return Math.max(0,2*Math.sqrt(i)*Math.exp(Math.min(e-i,30))-r/(1-r*n)*Math.exp(-t))})(lf/8,e/8,t)*8;return new V(...[.0069,.0149,.0332].map(e=>Math.exp(-Math.min(60,e*n))))}},bh=cf.layers.wide,xh=2**bh.z,Sh=Math.PI/180,Ch={map:null,n:0,busy:!1,async load(e){if(!(this.busy||this.map)){this.busy=!0;try{let t=await fetch(`${e}height.bin`);if(!t.ok)throw Error(t.status);this.set(new Uint16Array(await t.arrayBuffer()))}catch(e){console.warn(`relief:`,e.message)}}},set(e){this.map=e,this.n=Math.sqrt(e.length)},at(e,t){if(!this.map)return null;let n=((((t-W.lon+540)%360+360)%360-180+W.lon+180)/360*xh-bh.x)/bh.n,r=((1-Math.asinh(Math.tan(e*Sh))/Math.PI)/2*xh-bh.y)/bh.n;if(!(Math.min(n,r,1-n,1-r)>.1))return null;let i=this.n,a=n*i-.5,o=r*i-.5,s=Math.floor(a),c=Math.floor(o),l=e=>[(1-e)**3/6,2/3-.5*e*e*(2-e),2/3-.5*(1-e)**2*(1+e),e**3/6],u=l(a-s),d=l(o-c),f=0;for(let e=0;e<4;e++)for(let t=0;t<4;t++)f+=this.map[(c+e-1)*i+s+t-1]*u[t]*d[e];return f/14}},wh=160,Th=5,Eh=950,eg=4.5,tg=(e,t,n)=>Math.max(t,Math.min(n,e)),ng=class{constructor(e){this.g=e,this.near=!1,this.sites=mf.flatMap((e,t)=>[0,1].map(n=>({...np(e,t*2.1+n*2.8+.6,1.6+n*1.1),T:e,seen:0,runs:0,next:0}))),this.S=Array.from({length:wh},()=>({t:9,p:new I,v:new I})),this.i=0;let t=new di;this.pos=new Float32Array(960),t.setAttribute(`position`,new ni(this.pos,3)),this.lines=new ye(t,new sn({color:new V(6,2.6,.9),blending:2,transparent:!0,depthWrite:!1,fog:!1})),this.lines.frustumCulled=!1,this.lines.visible=!1,this.lines.layers.enable(4),e.near.add(this.lines),this.a=new I,this.me=new I}hit(){let e=this.g,t=e.f,n=5+Math.random()*7;t.plate>0?t.plate=Math.max(0,t.plate-n):(t.dmg+=.16,t.dmg>1&&(t.crashed=`flak`)),e.shake=Math.max(e.shake||0,1.1),e.flash=Math.max(e.flash||0,.15),e.audio.boom(),e.audio.jolt(.8),t.plate<=0&&!this.bare&&(this.bare=!0,e.msg(`Armour gone. Climb away`,5))}update(e,t){let n=this.g,r=n.f,i=r.over!==null&&r.over<4500&&r.M>.5&&!n.dead&&!n.secret.lost&&!r.ground;if(this.near=!1,!i&&!this.lines.visible)return;let a=this.me.set(Math.sin(r.hdg)*Math.cos(r.gam),Math.sin(r.gam),-Math.cos(r.hdg)*Math.cos(r.gam)).multiplyScalar(r.v);if(i&&e){let t=ep(r.lat,r.lon);for(let i of this.sites){let o=G(r,i);if(o>Th*2.5){i.seen&&(i.seen=0,i.runs++);continue}i.seen+=e;let s=n.alert.on||i.runs?4:11;if(!(o>Th||i.seen<s)){if(this.near=!0,i.h??=(n.f.relief?.(i.lat,i.lon)??0)/1e3,(i.next-=e)<=0){i.next=.07;let e=this.S[this.i=(this.i+1)%wh],n=this.a.copy(sp(t,r.alt/1e3,i.lat,i.lon,i.h)).multiplyScalar(1e3),o=n.length();e.t=0,e.p.copy(n);let s=o/Eh,c=.045;e.v.copy(n).multiplyScalar(-1).addScaledVector(a,s*(.9+Math.random()*.14)).normalize(),e.v.x+=(Math.random()-.5)*c,e.v.y+=(Math.random()-.5)*c,e.v.z+=(Math.random()-.5)*c,e.v.multiplyScalar(Eh)}Math.random()<e*.34*(1-o/Th/1.3)*tg(3.6/Math.max(1,r.M),.8,3)*(Math.abs(r.roll)>.6?.5:1)&&this.hit()}}}let o=!1;this.S.forEach((t,n)=>{t.t+=e;let r=n*6,i=this.pos;t.t>eg?i.fill(0,r,r+6):(o=!0,t.p.addScaledVector(t.v,e).addScaledVector(a,-e),i[r]=t.p.x,i[r+1]=t.p.y,i[r+2]=t.p.z,i[r+3]=t.p.x-t.v.x*.05,i[r+4]=t.p.y-t.v.y*.05,i[r+5]=t.p.z-t.v.z*.05)}),this.lines.visible=o,this.lines.position.copy(t),this.lines.geometry.attributes.position.needsUpdate=!0}},rg=(e,t,n)=>Math.max(t,Math.min(n,e)),ig=1.08,ag=9.81,og=268,sg=826,cg=128,lg=og/2,ug=e=>e*e/((ag-e*e/(lf*1e3))*Math.tan(ig))/1e3;function dg(e,t,n,r,i=0,a=1){let o=G(e,t),s=ug(n),c=rp(tp(e,t)-e.hdg);Math.abs(c)>1.8?(r.dir||=c<0?-1:1,c*r.dir<0&&Math.abs(c)>2.6&&(c=r.dir*3)):r.dir=0;let l=Math.abs(o*Math.sin(c)),u=o*Math.cos(c);if(Math.abs(c)>.06){if(r.on=Math.hypot(s-l,u)>s*(r.on?.95:1.07),!r.on)return 0}else r.on=!0;return rp(c-a*Math.asin(Math.min(.8,i/Math.max(o,.1))))}var fg=class{constructor(e){this.g=e,this.goal=null,this.side=1,this.st={on:!1},this.next=0,this.pts=[],this.pass=null,this.left=0,this.s=0,this.oy=236,this.arm=!0}get on(){return this.goal!==null&&this.g.phase===`cruise`&&!this.g.demo?.on}get off(){let e=this.g.stores?.kind,t=this.g.f.alt/1e3;return e===`lens`?t*.6:0}get good(){let{f:e,recon:t}=this.g,n=e.alt/1e3;return Math.min(t.wide,e.alt<9e3?t.wide:n*(t.long?1.73:1.19))}get lost(){let{f:e,recon:t}=this.g,n=mf[t.sel];return!this.on&&!e.up&&this.g.phase===`cruise`&&G(e,n)>this.good&&Math.abs(rp(tp(e,n)-e.hdg))>1.57}want(e,t){let{g:n}=this,{f:r,recon:i}=n,a=mf[e],o=G(r,a),s=rp(tp(r,a)-r.hdg);return this.next=0,n.phase!==`cruise`||n.demo?.on||n.tank.on||o<i.wide&&!(t&&(this.lost||this.on))||r.up&&Math.abs(s)>.9?(this.goal=null,!1):(this.goal=e,this.side=s<0?-1:1,this.st={on:!1},this.arm=o>=i.wide,this.look(),!0)}clear(){this.goal=null,this.next=0}way(){if(!this.on)return null;let{f:e,recon:t}=this.g,n=mf[this.goal],r=G(e,n),i=rp(tp(e,n)-e.hdg);return this.arm||=r>=t.wide||Math.abs(i)<1.2,this.arm&&(r<Math.max(1.5,e.alt/1e3*.6)||r<t.wide*.9&&Math.abs(i)>1.2)?(this.clear(),null):(Math.abs(i)>.6&&(this.side=i<0?-1:1),np(e,e.hdg+dg(e,n,e.v,this.st,this.off,this.side),400))}look(){let{g:e}=this,{f:t,recon:n,nav:r}=e,i=mf[this.on?this.goal:n.sel],a=t.v,o={lat:t.lat,lon:t.lon,hdg:t.hdg,roll:t.roll},s=ug(a),c=n.wide,l=Math.max(1,Math.min(6,s/70)),u=l*1e3/a,d=t.ap&&!this.on?r.route[r.idx]:null,f=G(o,i),p=0,m=null,h=this.side,g=!1,_=!this.on||this.arm,v={...this.st};this.pts=[[o.lat,o.lon]];for(let e=0;e<900;e++){let e=G(o,i);if(!_&&(e>=c||Math.abs(rp(tp(o,i)-o.hdg))<1.2)&&(_=!0,f=e),e<f&&(f=e),_&&m===null&&e<=c&&(m=p),m!==null&&e>f+c*.8+l*4||!this.on&&p>Math.max(420,G(t,i)+80))break;let n=t.roll;if(t.ap){let r=0;if(this.on&&!g){let n=rp(tp(o,i)-o.hdg);_&&(e<Math.max(1.5,t.alt/1e3*.6)||e<c*.9&&Math.abs(n)>1.2)?g=!0:(Math.abs(n)>.6&&(h=n<0?-1:1),r=dg(o,i,a,v,this.off,h))}else d&&!g&&(G(o,d)<20?g=!0:r=rp(tp(o,d)-o.hdg));n=t.lean||rg(r*(a>1500?7:3),-1.08,ig)}o.roll+=rg(n-o.roll,-.14*u,.14*u),o.hdg+=(ag-a*a/(lf*1e3))*Math.tan(rg(o.roll,-1.3,1.3))/a*u;let r=np(o,o.hdg,l);o.lat=r.lat,o.lon=r.lon,o.hdg=r.hdg,p+=l,this.pts.push([o.lat,o.lon])}this.pass=f,this.left=m??p,this.meets=m!==null}update(e){e<this.next||(this.next=e+.3,this.look())}draw(e,t,n=1/60){let{g:r}=this,{f:i,recon:a}=r,o=mf[a.sel],s=G(i,o),c=rp(tp(i,o)-i.hdg),l=s*Math.cos(c),u=Math.abs(s*Math.sin(c)),d=this.oy+=((l<0?128:236)-this.oy)*Math.min(1,n*4),f=Math.min(8,Math.min(...[(d-34)/Math.max(l,.1),(292-d)/Math.max(-l,.1),108/Math.max(u,.1),62/this.good].filter(e=>e>0)));this.s=this.s?this.s*Math.exp(Math.log(f/this.s)*Math.min(1,n*4)):f;let p=this.s,m=e=>{let t=G(i,e),n=tp(i,e)-i.hdg;return[lg+t*Math.sin(n)*p,d-t*Math.cos(n)*p]},h=this.pass<=this.good&&(this.on||Math.abs(c)<1.57);e.save(),e.translate(sg,cg),e.shadowColor=`#000`,e.shadowBlur=6,e.save(),e.beginPath(),e.rect(0,0,og,346),e.clip();let g=t=>e.strokeStyle=`rgba(255,255,255,${t})`;e.lineWidth=3,g(.62),e.beginPath(),e.arc(lg,d,this.good*p,0,7),e.stroke(),g(1),e.lineWidth=4,e.lineJoin=`round`,e.setLineDash(h?[]:[9,13]),e.beginPath(),this.pts.forEach((t,n)=>{let[r,i]=m({lat:t[0],lon:t[1]});if(!n)return e.moveTo(lg,d-16);Math.hypot(r-lg,i-d)>18&&e.lineTo(r,i)}),e.stroke(),e.setLineDash([]),mf.forEach((t,n)=>{let[r,i]=m(t),o=n===a.sel;(!a.best[t.id]||o)&&(e.fillStyle=`rgba(255,255,255,${o?1:.6})`,e.beginPath(),e.arc(r,i,o?6:4,0,7),e.fill(),o&&(g(1),e.lineWidth=3,e.strokeRect(r-14,i-14,28,28)))}),g(1),e.lineWidth=3.5,e.beginPath(),e.moveTo(lg,d-16),e.lineTo(145,d+12),e.lineTo(123,d+12),e.closePath(),e.fillStyle=`#000`,e.fill(),e.stroke(),e.restore(),e.shadowBlur=0,t(`${s<10?s.toFixed(1):Math.round(s)} km`,lg,374,34,`center`),e.restore()}},{min:pg,max:mg,abs:hg,exp:gg,sin:_g,sign:vg}=Math,yg=(e,t=0,n=1)=>mg(t,pg(n,e)),bg=(e,t,n)=>(n=yg((n-e)/(t-e)))*n*(3-2*n),xg={low:{roll:.95,heavy:1.1,pull:1.35,nose:0,gust:1,vib:.1,hz:.7},sonic:{roll:.55,heavy:1.6,pull:.6,nose:0,gust:.4,vib:.25,hz:1.2},fast:{roll:.9,heavy:.75,pull:1.15,nose:0,gust:0,vib:.08,hz:1},ram:{roll:.62,heavy:.5,pull:.95,nose:.012,gust:0,vib:.42,hz:2.3},scram:{roll:.4,heavy:2,pull:.62,nose:.05,gust:0,vib:.16,hz:.5},sprint:{roll:.6,heavy:.8,pull:.85,nose:0,gust:.7,vib:.7,hz:1.7},edge:{roll:.4,heavy:1.8,pull:.5,nose:0,gust:0,vib:0,hz:.5},dive:{roll:.5,heavy:1.4,pull:.75,nose:0,gust:0,vib:.3,hz:.8},land:{roll:.95,heavy:1.2,pull:1.35,nose:0,gust:.4,vib:.06,hz:.6}},Sg=e=>e.land?`land`:e.up?e.dive?`dive`:`edge`:e.mode===2?`scram`:e.mode===1?e.tough&&e.q>2e5?`sprint`:`ram`:e.M>1.12?`fast`:e.M>.92?`sonic`:`low`,Cg=e=>bg(1200,9e3,e.q),wg=.3,Tg=[.9,.3,.12],Eg=[2.3,4.2];function e_(e,t){let n=xg[e.at=Sg(e)],r=e.H??={...n};for(let e in n)r[e]+=(n[e]-r[e])*(1-gg(-t*1.6));let i=e.pow;return e.pow+=(e.thr-e.pow)*(1-gg(-t/Tg[e.mode])),e.dpow=e.pow-i,r}function t_(e,t,n){let r=e.H,i=e.time,a=e.v,o=e.jets?1:Cg(e),s=pg(1,(e.fuel*.85+e.ker*.2+e.bor*.3)/80),c=r.gust*gg(-e.alt/3500),l=e.mode?0:gg(-(((e.M-1)/.055)**2));if(e.gamCmd=yg(e.gamCmd+n.pitch*e.fine*t*pg(.12,.02+28/mg(80,a))*r.pull-.022*l*t+r.nose*e.dpow,-.7,.8),e.gam+=c*.01*(_g(i*1.1+2)+.6*_g(i*2.7))*t,e.jet=(1-o)*mg(hg(n.roll),hg(n.pitch)),e.lean&&!n.roll)return e.bank(yg((e.lean-e.roll)*1.2,-.34,.34),t);let u=(n.roll?(e.jets?2.4:1)*n.roll*(e.fine+1)/2*r.roll:hg(e.roll)<.1?-e.roll*.8:0)+c*.045*(_g(i*1.3)+.6*_g(i*2.9+1)+.4*_g(i*5.3+2))+.1*l*_g(i*2.2)*_g(i*.9+1);e.rr+=(u-e.rr)*(1-gg(-t/(e.lag*r.heavy*(.5+.5*s)*(hg(u)<hg(e.rr)?.7:1))))*o,o<1&&(e.rr=yg(e.rr+n.roll*wg*(1-o)*t,-.6,.6),!n.roll&&hg(e.rr)<.04&&(e.rr*=gg(-t*2*(1-o)))),e.roll+=e.rr*t,hg(e.roll)>1.2&&(e.roll=1.2*vg(e.roll),e.rr=0)}function n_(e,t){let n=e.mode===1&&e.run&&e.pow>.25&&!e.unstart,r=e.tough?2:0,i=n?bg(Eg[0]+r,Eg[1]+r,hg(e.n)):0;e.buzz+=(i-e.buzz)*(1-gg(-t*5)),e.choke=mg(0,e.choke+(e.buzz>.45?e.buzz:-.6)*t),e.strike=mg(0,e.strike-.15*t),(e.choke>2.2||n&&e.n>4.7+r)&&(e.choke=0,e.unstart=1.1,e.rr+=.45*(vg(e.roll)||1),e.gamCmd=e.gam,e.pitch-=.35*(e.pitch-e.gam),e.coughs++,e.strike++)}var r_={edge:`Gas jets: stop a roll with the opposite key`},i_=class{constructor(){this.x=this.y=this.z=this.ph=0,this.hz=1}update(e,t,n){let r=1-gg(-e*5),i=t.H,a=n&&i?i.gust*gg(-t.alt/3500):0,o=this.t=(this.t||0)+e;this.hz+=((n&&i?i.hz:1)-this.hz)*r,this.ph+=e*this.hz,this.y+=((n?yg((1-t.n)*.011,-.024,.014):0)+a*.007*(_g(o*1.9)+.5*_g(o*4.3))-this.y)*r,this.z+=((n?yg(t.ax*.0032,-.035,.075):0)-this.z)*r,this.x+=(a*.006*_g(o*1.3+1)+(n?yg(-t.rr*.02,-.012,.012):0)-this.x)*r}},a_=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<e[n][0]){let r=e[n-1],i=e[n];return r[1]+(i[1]-r[1])*(t-r[0])/(i[0]-r[0])}return e.at(-1)[1]},o_=[[[0,840],[.35,1250],[.6,1750],[.95,1950],[1.15,2150],[2,2350],[2.8,2e3],[3.2,900],[3.55,0]],[[2.2,0],[2.7,1300],[3.2,1500],[4,1450],[5.5,1100],[6.4,420],[6.9,0]],[[4.7,0],[5.4,800],[7,1400],[9,1050],[10,480],[10.6,200],[12,0]]],s_=[[.3,1.6],[.5,3.2],[.8,6.4],[1.2,9.4],[2,14.6],[3,18.5],[4,22.5],[5,25],[6,27],[8,31.5],[10,35.2],[11,37],[13,40.6]],c_=[[8,31.5],[10,41],[13,54],[17,64],[20,68],[21,69]],l_=[[9.5,34.5],[10.5,38],[12,45],[14,51],[16,57],[18,62],[20,66],[21,67]],u_=3.2,d_=6e3,f_=[[3.3,0],[3.7,6],[4.5,12],[5.4,17],[7,23],[8.5,28],[10,33],[13,39]],p_=[[3.6,0],[4,4],[4.5,8],[5.4,13],[7,18.5],[8.5,25.5],[10,32],[13,38.5]],m_=9.81,h_=550,g_=7e4,__=85e3,v_=2e4,y_=3e4,b_=4,x_=3,S_=2,C_=class{constructor(){this.hi=!1,this.load=0,this.cdx=0,this.tough=!1,this.relief=null,this.light=!1,this.reset()}reset(){Object.assign(this,{lat:df.lat,lon:df.lon,x:0,z:0,alt:4,hdg:0,gam:0,gamCmd:0,pitch:0,roll:0,rr:0,lag:.2,v:0,thr:0,mode:0,spool:0,spool2:0,run:0,run2:0,fuel:45,ker:32,hold:null,form:null,brk:0,gear:1,ground:!0,T:-4,M:0,q:0,n:1,dmg:0,ap:!1,time:0,brake:!0,flown:0,maxM:0,maxT:0,maxA:0,crashed:null,unstart:0,mu:.34,bite:1,chute:0,landed:!1,td:null,rwy:{x:0,w:200,z0:1e9,z1:-4600},fine:1,cl0:0,land:null,floor:null,boost:0,bor:0,dive:!1,back:!1,lean:0,cool:100,film:!1,gas:100,jets:!1,retro:!1,out:!1,lights:3,torn:!1,tyres:!1,noChute:!1,noBrake:!1,belly:!1,pow:0,dpow:0,ax:0,buzz:0,choke:0,coughs:0,strike:0,jet:0,at:`low`,H:null,sprint:!1,hands:!1,put:null,plate:100,paint:100,burn:0,need:0,seek:0})}get low(){return this.torn||this.belly||this.landed===!1&&this.gear<.1&&this.alt<60?he:4}get limit(){return this.light?2720:2560}get hot(){return this.film&&this.cool>10}puff(e){if(!this.jets)return void(this.retro=!1);this.gas=Math.max(0,this.gas-e*100/(this.retro?38:75)),this.gas||(this.jets=!1)}get most(){let e=g_+__*this.fuel/100+v_*this.ker/100+y_*this.bor/100+this.load;return Math.max(.08,Math.min(x_,b_*m_*e/Math.max(1,.08*this.q*h_)))}get stage(){return this.mode===2?this.hi&&!this.back?4:3:this.mode===1?2:this.st1=+(this.M>(this.st1?.84:.92))}get up(){return this.hi&&this.boost>0&&!this.back}prog(e=this.M){return a_(this.up?this.dive?l_:c_:s_,e)}get heat(){return Math.max(0,Math.min(1.1,(this.T-550)/1850))}get glass(){return this.sprint&&this.M<4&&this.alt<12e3}get over(){let e=this.relief?.(this.lat,this.lon);return e==null?null:this.alt-e}follow(e,t){let n=t*t/(1.4*m_),r=this.hands?this.thr:0,i=(a_(f_,this.M)*(1-r)+a_(p_,this.M)*r)*1e3,a=9.81*Math.tan(this.roll)/Math.max(200,t)/t,o=e=>{let t=np(this,this.hdg+a*e/2,e/1e3),n=this.relief?.(t.lat,t.lon);return Math.max(i,n==null?d_:n+300)},s=Math.max(-.16,Math.min(.2,(o(t*1.5)-e)/(t*4)));for(let r=t*.8;r<45e3;r+=250){let i=Math.max(300,r-t*.7);s=Math.max(s,(o(r)-e)/i-i/(2*n))}return Math.min(.32,s)}bank(e,t){this.rr+=(e-this.rr)*(1-Math.exp(-t/(this.lag*(Math.abs(e)<Math.abs(this.rr)?.7:1)))),this.roll+=this.rr*t}step(e,t,n){let r=this.alt,i=r/1e3,a=i<11?288-6.5*i:i<20?216.6:i<32?196.6+i:i<47?228.6+2.8*(i-32):i<51?270.6:i<71?270.6-2.8*(i-51):214.6-2*(Math.min(i,85)-71),o=20.05*Math.sqrt(a),s=1.225*Math.exp(-i/(i<11?8.7:7.2))*(i<11?1:1.3),c=this.v,l=this.M=c/o,u=this.q=.5*s*c*c,d=g_+__*this.fuel/100+v_*this.ker/100+y_*this.bor/100+this.load,f=d*m_*Math.max(.05,1-c*c/(m_*64e5));this.lag=(.16+.16*(d-g_)/105e3)*(this.stage>2?1.4:1)*(this.jets?.35:1),this.puff(e),this.film&&(this.cool=Math.max(0,this.cool-e*100/1500),this.cool||(this.film=!1)),this.spool+=(this.run-this.spool)*e/3,this.spool2+=(this.run2-this.spool2)*e/3,this.unstart=Math.max(0,this.unstart-e),e_(this,e),this.jet=0;let p=(this.mode?this.fuel:this.ker)>0?this.pow*(this.spool+this.spool2)/2*(this.up?Math.min(1,u/15e3):1):0,m=l<1?1:Math.min(this.tough&&this.mode===1?4.2:1.15,Math.max(.3,u/4e4)),h=p*1e3*a_(o_[this.mode],this.hot&&l>7?7+(l-7)/1.85:l)*m*(this.unstart>0?0:1-.45*this.buzz);this.hi&&!this.boost&&!this.back&&this.mode===2&&l>=7.8&&this.bor>0&&this.thr>.5&&(this.boost=1),this.boost===1&&(this.thr>.05&&(h+=26e5*this.thr,this.bor=Math.max(0,this.bor-this.thr*e*100/330)),this.bor<=0||l>20.2+(this.film?1.3:0))&&(this.boost=2,this.thr=0),this.up&&this.boost===2&&((this.dive||l<12)&&(this.brk+=(Math.min(4.2,Math.max(0,(l-10.3)*1.6))*+!!this.dive-this.brk)*e*.25),l<10.4&&(this.back=!0,this.brk=0,this.thr=1));let g=p*(h/(l<3.2&&!(this.mode===1&&u>15e4)?105e3:6e4)+1.5)*e*100;this.mode?this.fuel=Math.max(0,this.fuel-g/__):this.ker=Math.max(0,this.ker-3*g/v_);let _=Math.max(-.05,Math.min(.27,(f/Math.max(.45,Math.abs(Math.cos(this.roll)))/Math.max(1,u*h_)-this.cl0)/2.4));if(this.ground){let n=u>2600;this.pitch+=(Math.max(0,t.pitch)*(n?.19:0)-this.pitch)*e*.9,this.hdg+=t.roll*e*.06*Math.min(1,c/8)*(c>60?.35:1)*(this.belly?.25:1),this.roll*=1-e,this.rr=0,this.gam=0;let r=u*h_*(2.4*this.pitch+.05),i=u*h_*.022+(this.belly?.3:this.tyres?.065:.018)*Math.max(0,d*m_-r)+(this.brake?this.mu*(this.bite||1)*d*m_*+(c>.1||h>this.mu*(this.bite||1)*d*m_):0)+u*this.chute;this.v=Math.max(0,c+(h-i)/d*e),this.brake&&c<.3&&h<this.mu*(this.bite||1)*d*m_&&(this.v=0),this.n=1,this.ax=(this.v-c)/e,this.buzz=0,r+h*Math.sin(this.pitch)>d*m_*1.06&&!this.belly&&(!this.landed||this.thr>.5)&&(this.ground=!1,this.alt=4+_e(this.pitch,this.roll),this.gamCmd=.09,this.gam=.012);{let e=this.rwy;(Math.abs(this.x-e.x)>e.w&&c>9||this.z<e.z1)&&(this.crashed=`overrun`)}}else if(this.form)this.rr=0,this.form(e,this,t,_);else{let i=this.ap,a=this.hold,o=this.lean;if(this.sprint&&this.mode===2&&l<5.3&&(this.mode=1),i&&this.sprint&&!this.land&&(this.put!==null&&this.thr!==this.put?this.hands=!0:l<3.2&&(this.hands=!1),this.hands||(this.thr=l>3.5500000000000003||this.brk>.05?0:Math.max(0,Math.min(1,this.need+(u_-l)*5))),this.put=this.thr),i&&this.land)this.land(e,this);else if(i){let t=a?a.alt:this.prog(l)*1e3;this.sprint?(this.seek-=e)<=0&&(this.seek=.1,this.gamCmd=this.follow(r,c)):this.gamCmd=Math.max(-.1,Math.min(l<.36?.2:l<2.6?.5:.26,(t-r)/Math.max(1500,c*(l<1.1?4.5:l<2.6?6:9))));let i=0;a?i=rp(a.hdg-this.hdg):n&&(i=rp(tp(this,n)-this.hdg));let s=Math.max(-1.08,Math.min(1.08,i*(c>1500?7:3))),u=o||Math.abs(this.roll)>1.1?.34:.14;this.bank(Math.max(-u,Math.min(u,((o||s)-this.roll)*1.2)),e)}else t_(this,e,t);let s=this.gamCmd+_+Math.max(-.04,Math.min(.04,(this.gamCmd-this.gam)*.6)),p=this.tough&&(u>13e4||i&&this.sprint),g=p?Math.max(.03,45/c):.16;this.pitch+=Math.max(-g,Math.min(g,(s-this.pitch)*(p?3.5:2.2)))*e;let v=Math.cos(this.roll)<0?-1:1,y=p?2.6*d*m_/(u*h_*2.4):9,b=Math.max(v<0?-.27:-.12,_*v-y*.35,Math.min(.27,_*v+y,(this.pitch-this.gam)*v)),x=u*h_*(2.4*b+this.cl0),S=.0125+.009*Math.exp(-(((l-1.1)/.22)**2))+.35*b*b+this.gear*.012+this.brk*.08+this.cdx+(this.torn?.004:0)+this.chute/h_+(this.sprint&&l>3.5500000000000003?.03*(this.hands?1-this.thr:1):0);this.need=u*h_*S/Math.max(1,1e3*a_(o_[this.mode],l)*m),this.n=x/(d*m_);let C=this.retro?S_*m_:0;if(this.ax=(h-u*h_*S)/d-C,n_(this,e),this.v=Math.max(20,c+((h*Math.cos(b)-u*h_*S)/d-C-m_*Math.sin(this.gam))*e),this.gam+=(x*Math.cos(this.roll)+h*Math.sin(b)*v-f*Math.cos(this.gam))/(d*Math.max(60,c))*e,this.gam=Math.max(-1.2,Math.min(1.2,this.gam)),this.hdg+=x*Math.sin(this.roll)/(d*Math.max(60,c)*Math.cos(this.gam))*e,this.alt<this.low+.1+(this.gear>.9?_e(this.pitch,this.roll):0)&&this.gam<0){let e=c*Math.sin(-this.gam),t=this.rwy;this.td={sink:e,x:this.x-t.x,z:this.z,v:c},Math.abs(this.x-t.x)>t.w||this.z>t.z0||this.z<t.z1?this.crashed=`short`:e<6&&this.gear>.9&&Math.abs(this.roll)<.3?(this.ground=!0,this.landed=!0,this.gam=0,this.alt=4):this.gear<.1&&e<3.4&&Math.abs(this.roll)<.14?(this.belly=this.ground=this.landed=!0,this.gam=0,this.alt=he):this.crashed=this.gear>.9?`hard`:`belly`}else(this.floor&&this.alt-this.low<this.floor(this.x,this.z)||!this.floor&&this.alt<5e3&&this.over<2&&this.over!==null)&&(this.crashed=`ground`)}let v=this.v*Math.cos(this.gam)*e/1e3;if(this.x+=Math.sin(this.hdg)*v*1e3,this.z-=Math.cos(this.hdg)*v*1e3,this.alt=Math.max(this.low,this.alt+this.v*Math.sin(this.gam)*e),v>0){let e=np(this,this.hdg,v);this.lat=e.lat,this.lon=e.lon,this.hdg=e.hdg}this.ground||(this.flown+=v);let y=(this.film?.56:1)*17415e-8*Math.sqrt(s/.05)*c**3,b=a*(1+.17*l*l),x=Math.max(0,Math.min(1,(18-i)/6)),S=Math.max(a*(1+.17*l*l)>1200?0:a*(1+.17*l*l),(y/(.85*5.67e-8))**.25),C=S+(Math.min(S,b)-S)*x-273;this.T+=(C-this.T)*Math.min(1,e/14),this.T>this.limit&&(this.dmg+=e*(this.T-this.limit)/2500),this.dmg>1&&(this.crashed=`heat`),this.burn=this.tough?Math.min(6,Math.max(0,(s**.8*c**3/133e7-.5)*2)**2):0,this.paint=Math.max(0,this.paint-this.burn*e*100/600),this.maxM=Math.max(this.maxM,l),this.maxT=Math.max(this.maxT,this.T),this.maxA=Math.max(this.maxA,r),this.time+=e}shift(){return this.mode>1?`last`:this.M<[2.7,5.35][this.mode]?`early`:(this.mode++,`ok`)}},w_=45,T_=new ii,E_=new Float32Array(1),e1=new Int32Array(E_.buffer),t1=0,n1=e=>{E_[0]=e,t1=Math.imul(t1^e1[0],16777619)+40503|0},r1=3e4,i1=42e3,a1=85e3,o1=13e4,s1=78e4,c1=45,l1=class{constructor(e){this.g=e,this.strain=this.viol=this.due=0,this.next=0}say(e,t=6){this.g.msg(e,t)}bang(e){let t=this.g;if(t.shake=Math.max(t.shake||0,1+2*e),t.audio.jolt(.8+.5*e),t.warp=1,e>.5){t.audio.boom();for(let e of[500,1300,2400])setTimeout(()=>t.audio.creak(.8),e)}}flameout(e){let{g:t}=this,n=t.f;n.out||n.ground||t.fx.ign||(n.out=!0,n.run=n.run2=0,n.spool*=.5,n.spool2*=.5,n.unstart=1.5,n.boost===1&&(n.boost=2,n.thr=0),this.bang(.45),t.audio.alarm(),this.say(e+(n.lights>0?` Relight <kbd>E</kbd>`:` No igniters left`),7))}relight(){let{g:e}=this,t=e.f;if(!t.out||e.t<(this.wait||0))return e.audio.deny();if(t.lights<=0)return this.say(`No igniters left. Glide`,5),e.audio.deny();this.wait=e.t+3,t.lights--,e.audio.clunk();let n=t.M>=5.4?2:+(t.M>=2.6),r=(n?t.fuel:t.ker)>0;if(t.q<2500||!r)return e.audio.jolt(.4),this.say(r?`Air too thin. It did not light`:`No fuel. It will not light`,5);t.mode=n,t.out=!1,t.run=t.run2=1,t.spool=Math.max(t.spool,.35),t.spool2=Math.max(t.spool2,.35),t.thr=Math.max(t.thr,.6),e.audio.ignite(),e.fx.hit(.5),e.shake=1.4,this.say(t.lights?`Engines lit. Igniters left: ${t.lights}`:`Engines lit. That was the last igniter`,6)}tear(){let{g:e}=this,t=e.f;t.torn=!0,t.gear=0,t.ap=!1,t.rr+=(Math.random()<.5?-1:1)*.8,t.gamCmd+=.05,t.dmg+=Math.min(.65,.06+t.M*.055),this.viol=5,e.plane.tear(e.near,t.v),this.bang(1),e.pip&&(e.pip=!1,e.lean2(null)),t.mode&&!t.up?this.due=.7:this.say(`Landing gear torn off`,7)}chute(){let{g:e}=this,t=e.f;if(t.noChute||t.ground||t.v<60)return e.audio.deny();this.rip()}rip(){let{g:e}=this;e.f.noChute=!0,this.bang(.6),this.say(`Too fast. The brake chute tore away`)}start(e,t){let{g:n}=this,r=n.f,i=t.set,a=()=>{r.lights=Math.max(0,r.lights-1)};return i[e]&&e!==`start`?!1:e===`start`&&i.bat&&!i.pump?(a(),n.audio.system(`engine`),this.bang(.1),this.say(`No fuel pump. Igniter wasted`),!0):e===`start`&&i.pump&&!i.chill?(a(),r.dmg+=.12,n.flash=.3,this.bang(.6),this.say(`Hot hydrogen lines. The engine banged and cracked its liner`),!0):e===`start`&&t.k===6&&r.spool<.6?(a(),r.run=0,r.spool*=.6,t.back(5),this.bang(.35),this.say(`Too soon. Engine 1 stalled. Start it again`),!0):e===`gen`&&i.bat&&!(r.run2&&r.spool2>.6)?(this.bang(.1),t.dark(),this.say(`No engines on the generators. The battery tripped. Start over`),!0):!1}update(e,t){let{g:n}=this,r=n.f,i=n.plane,a=(e,t)=>{n.t>this.next&&(this.next=n.t+4,n.audio.alarm(),this.say(e,3.5),n.warp=Math.min(n.warp,2))};if(n.dead||n.secret.lost||n.land.going||r.form){this.strain=this.due=0;return}if(this.due>0&&(this.due-=e)<=0&&this.flameout(`Landing gear torn off. Engines out.`),this.viol>0&&(this.viol-=e,n.shake=Math.max(n.shake||0,Math.min(1,this.viol/2.5)*(1.6+.9*Math.sin(n.t*41)*Math.sin(n.t*13))),r.rr+=Math.sin(n.t*9)*e*.5*this.viol/5,Math.random()<e*1.3&&n.audio.creak(.7)),r.ground){this.strain=0,n.phase===`takeoff`&&r.brake&&r.v>14&&!r.tyres&&(r.v>c1?(r.tyres=!0,this.bang(.7),this.say(`Wheels locked. The tyres burst`)):a(`Brakes are on. Release <kbd>B</kbd>`)),r.tyres&&r.v>3&&(n.shake=Math.max(n.shake||0,.35+.35*Math.min(1,r.v/60)*Math.abs(Math.sin(n.t*27)))),r.belly&&r.v>2&&(n.shake=Math.max(n.shake||0,.9+.5*Math.abs(Math.sin(n.t*23))));return}{let e=i.gearT,o=r.gear>.5?r1:i1,s=r.q/o;!r.torn&&e>.1?(s>.72&&(n.shake=Math.max(n.shake||0,(.25+.9*Math.max(0,s-.72))*(.5+.5*e)),r.gear>.5&&a(`Too fast for the wheels. Gear up <kbd>G</kbd>`)),this.strain=Math.max(0,this.strain+t*(s>1?.22+1.6*(s*s-1):-.3)),this.strain>1&&(this.strain=0,this.tear())):this.strain=0}n.ab&&r.brk>Math.min(.5,r.most/2)&&r.q>(r.tough?s1:a1)&&(r.noBrake=!0,n.ab=!1,r.dmg+=.08,r.rr+=(Math.random()<.5?-1:1)*.5,this.viol=2.5,this.bang(.8),this.say(`Too fast. The air brake tore off`));let o=r.tough?s1:o1;if(r.q>o*(r.tough?.95:.9)&&(n.shake=Math.max(n.shake||0,.5+3*Math.max(0,r.q/o-.9)),a(`Too fast this low. Climb or throttle back`),r.q>o&&(r.dmg+=t*(r.q/o-1)*.35)),!r.ap&&r.relief&&r.alt<6e3){let e=3.5,t=np(r,r.hdg,r.v*e/1e3),n=r.relief(t.lat,t.lon);n!==null&&r.alt+r.v*Math.sin(r.gam)*e<n+40&&a(`Pull up <kbd>S</kbd>`)}r.out||!r.run||r.up||n.ab||n.land.on||n.fx.ign||(r.mode===2&&r.M<4.6&&!n.land.down?this.flameout(`Too slow for the scramjet.`):r.mode===1&&r.M<2.15&&!n.land.down?this.flameout(`Too slow for the ramjet.`):r.mode===0&&r.M>3.42?this.flameout(`Too fast for the turbojets.`):r.mode&&(Math.abs(r.n)>(r.tough?7.4:5.4)||r.strike>2.4)&&(r.strike=0,this.flameout(`Turned too hard. The inlet choked.`))),r.out&&!r.lights&&r.M<5&&n.secret.over()&&!n.land.on&&n.secret.wound(`fuel`)}},u1={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},d1=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},f1=new bi(-1,1,1,-1,0,1),p1=new class extends di{constructor(){super(),this.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new B([0,2,0,0,2,0],2))}},m1=class{constructor(e){this._mesh=new H(p1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,f1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},h1=class extends d1{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nn.clone(e.uniforms),this.material=new Et({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new m1(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},g1=class extends d1{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},_1=class extends d1{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},v1=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new yt);this._width=n.width,this._height=n.height,t=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new h1(u1),this.copyPass.material.blending=0,this.timer=new lt}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}g1!==void 0&&(r instanceof g1?n=!0:r instanceof _1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},y1={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},b1=class e extends d1{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new yt(256,256):new yt(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(i,a,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ei(i,a,{type:tn,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ei(i,a,{type:tn,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=y1;this.highPassUniforms=nn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Et({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new yt(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nn.clone(u1.uniforms),this.blendMaterial=new Et({uniforms:this.copyUniforms,vertexShader:u1.vertexShader,fragmentShader:u1.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new Sn,this._fsQuad=new m1(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new yt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Et({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};b1.BlurDirectionX=new yt(1,0),b1.BlurDirectionY=new yt(0,1);var x1=`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,S1=`uniform sampler2D tD; uniform float uL,uF; float dist(vec2 p){ float d=texture2D(tD,p).r; return uL<0.?-uL/max(d-uL/uF,1e-9):exp2(d*uL)-1.; }`,C1=e=>e.near*e.far/(e.far-e.near),w1=class extends d1{constructor(e){super(),this.g=e,this.needsSwap=!1,this.rt=new ei(4,4,{depthBuffer:!1});let t=this.u={tD:{value:null},uL:{value:1},uF:{value:1},uT:{value:new yt},uP:{value:new yt},tA:{value:this.rt.texture}};this.find=new m1(new Et({uniforms:t,vertexShader:x1,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 v; uniform vec2 uT,uP; ${S1}
      vec3 at(vec2 p){ float w=dist(p); return vec3((p*2.-1.)*uT*w,-w); }
      vec3 slope(vec2 p,vec3 c,vec2 d){ vec3 a=at(p+d)-c,b=c-at(p-d); return abs(a.z)<abs(b.z)?a:b; }
      void main(){ float w=dist(v); if(w>90.){ gl_FragColor=vec4(1.); return; } vec3 c=at(v),n=normalize(cross(slope(v,c,vec2(uP.x,0.)),slope(v,c,vec2(0.,uP.y))));
        float R=mix(.9,2.2,smoothstep(3.,30.,w)),r=min(.22,R/(w*uT.y)*.5),a=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),s=0.;
        for(int i=0;i<14;i++){ float k=(float(i)+.5)/14.; a+=2.39996; vec3 q=at(v+vec2(cos(a)*uT.y/uT.x,sin(a))*r*k)-c; float l=dot(q,q); s+=max(0.,dot(q,n)-.004*w-.006)/(l+.02)*sqrt(l)*max(0.,1.-l/(R*R)); }
        float o=pow(clamp(1.-1.9*s/14.,0.,1.),1.35); gl_FragColor=vec4(vec3(mix(o,1.,smoothstep(45.,90.,w))),1.); }`})),this.lay=new m1(new Et({uniforms:t,vertexShader:x1,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,fragmentShader:`varying vec2 v; uniform vec2 uP; uniform sampler2D tA; float s; void main(){ float c=texture2D(tA,v).r,o=0.; for(int i=0;i<4;i++) for(int j=0;j<4;j++) o+=texture2D(tA,v+(vec2(float(i),float(j))-1.5)*uP*1.).r; gl_FragColor=vec4(vec3(o/16.),1.); }`}))}wanted(){let e=this.g;return this.on=!this.off&&e.showNear&&e.world.mode===`ground`&&e.view!==`cockpit`}setSize(e,t){this.rt.setSize(Math.ceil(e/2),Math.ceil(t/2)),this.u.uP.value.set(2/e,2/t)}render(e,t,n){if(!this.on)return;let r=this.g.cam,i=Math.tan(r.fov*Math.PI/360);this.u.uT.value.set(i*r.aspect,i);{let e=C1(r);this.u.uL.value=this.g.REV?-e:Math.log2(r.far+1),this.u.uF.value=r.far}this.u.tD.value=n.depthTexture;let a=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.rt),this.find.render(e),n.resolveDepthBuffer=!1,e.setRenderTarget(n),this.lay.render(e),e.autoClear=a}},T1=class extends d1{constructor(e,t){super(),this.g=e,this.ao=t,this.needsSwap=!1}render(e,t,n){let r=this.g,i=r.world,a=i.mode===`high`,o=this.renderToScreen?null:n;e.autoClear=!1,n.resolveDepthBuffer=this.ao.wanted();let s=a&&r.showNear&&r.view!==`cockpit`&&!r.fullSky;a&&!this.g.tvSplat&&i.drawSplats(i.cam,n.width,n.height);let c=i.splats?.visible;if(s){let t=Math.round(n.width*.7),r=Math.round(n.height*.7);this.lo??=new ei(4,4,{type:tn,depthBuffer:!1}),(this.lo.width!==t||this.lo.height!==r)&&this.lo.setSize(t,r);let a=i.terr?.visible;i.terr&&(i.terr.visible=i.splats.visible=!1),e.setRenderTarget(this.lo),e.render(i.scene,i.cam),i.terr&&(i.terr.visible=a,i.splats.visible=c),i.useLow(this.lo.texture)}if(e.setRenderTarget(o),e.clear(),a&&r.view===`cockpit`&&!r.fullSky){let t=e.shadowMap.autoUpdate,n=r.cam.layers.mask;e.shadowMap.autoUpdate=!1,r.cam.layers.set(3),r.near.overrideMaterial=this.mask??=new Sn({colorWrite:!1,fog:!1}),e.render(r.near,r.cam),r.near.overrideMaterial=null,r.cam.layers.mask=n,e.shadowMap.autoUpdate=t}e.render(i.scene,i.cam),i.unsplat(),s&&i.useLow(null),this.g.showNear&&(e.clearDepth(),e.render(this.g.near,this.g.cam))}},E1={uniforms:{tDiffuse:{value:null},uT:{value:0},uExp:{value:1},uFade:{value:1},uCloud:{value:0},uCloudCol:{value:new V(.02,.02,.024)},uCA:{value:.0012},uAsp:{value:1},uG:{value:0},uPunch:{value:0},uRip:{value:new yt},uCrisp:{value:0},uDark:{value:0},uHaze:{value:0}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D tDiffuse; uniform float uT,uExp,uFade,uCloud,uCA,uAsp,uG; uniform vec3 uCloudCol; uniform float uPunch; uniform vec2 uRip; uniform float uCrisp,uDark,uHaze;
  float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3)*.14+n(p*9.)*.09; }
  vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
  void main(){ vec2 c=v-.5; float r2=dot(c,c); vec2 o=c*r2*(uCA+uPunch*.02)*8.; vec2 s=v; if(uRip.y>.002){ float d=length(c*vec2(uAsp,1.)),k=(d-uRip.x)*9.; s-=c/max(d,.02)*uRip.y*.05*k*exp(-k*k); }
    // a long lens looks through forty kilometres of moving air
    if(uHaze>.002){ vec2 p=vec2(v.x*uAsp,v.y); s+=uHaze*(vec2(n(p*vec2(9.,15.)-vec2(0.,uT*2.6)),n(p*vec2(11.,13.)+vec2(5.,-uT*3.1)))-.5)*.0085+uHaze*(vec2(n(p*34.-vec2(uT,uT*7.)),n(p*31.+vec2(9.,-uT*6.)))-.5)*.0032; }
    vec3 x=vec3(texture2D(tDiffuse,s+o).r,texture2D(tDiffuse,s).g,texture2D(tDiffuse,s-o).b);
    // from the seat nothing may soften the dials: no fringes, no smear, and a light sharpening that never rings past its neighbours
    if(uCrisp>.5){ vec2 e=1./vec2(textureSize(tDiffuse,0)); vec3 a=texture2D(tDiffuse,s+vec2(e.x,0.)).rgb,b=texture2D(tDiffuse,s-vec2(e.x,0.)).rgb,d=texture2D(tDiffuse,s+vec2(0.,e.y)).rgb,f=texture2D(tDiffuse,s-vec2(0.,e.y)).rgb; vec3 lo=min(x,min(min(a,b),min(d,f))),hi=max(x,max(max(a,b),max(d,f))); x=clamp(x+(x*4.-a-b-d-f)*.22,lo,hi); }
    if(uPunch>.02){ float j=h(gl_FragCoord.xy+uT); vec3 a=vec3(0.); for(int i=0;i<8;i++) a+=texture2D(tDiffuse,.5+(s-.5)*(1.-uPunch*.16*(float(i)+j)/8.)).rgb; x=mix(x,a/8.,smoothstep(.02,.25,uPunch)*smoothstep(.01,.12,r2)); }
    if(uCloud>.001){ vec2 p=c*vec2(uAsp,1.); float a=length(p); vec2 q=p/max(a,.01)*1.3+(log(a+.06)*2.2-uT*2.6)*vec2(.8,.6); float w=mix(fb(p*3.+uT*.7),fb(q*2.),smoothstep(.05,.5,a)); x=mix(x,uCloudCol*(.45+1.1*w),clamp(uCloud*(1.05+(w-.5)*2.*(1.-uCloud)),0.,1.)); }
    x*=uExp; x*=1.-r2*(.95+.55*uDark*(1.-uCrisp)); float l=dot(x,vec3(.3,.59,.11)); x=mix(vec3(l),x,.84); x=aces(x); x=mix(x,x*smoothstep(-.02,.22,dot(x,vec3(.3,.59,.11))+.045),.75*uDark); /* at night the shadows close up to black; only what is lit is seen */
    l=dot(x,vec3(.3,.59,.11)); x=mix(x*vec3(.90,1.0,1.03),x*vec3(1.05,1.,.93),smoothstep(.08,.6,l)); x+=vec3(.0015,.004,.005)*(1.-l)*(1.-.88*uDark);
        x=pow(x,vec3(1./2.2)); x+=(h(gl_FragCoord.xy)-.5)/255.; x*=uFade; gl_FragColor=vec4(x,1.); }`},e0=Math.PI*2;function t0(e,t,n,r,i,a=.5){let o=o=>g(o?e:e*a,o?t:t*a,s=>{o||s.scale(a,a);let c=n,l=()=>(c=c*16807%0x7fffffff)/0x7fffffff,u=t=>{for(let n of[-e,0,e])s.save(),s.translate(n,0),t(),s.restore()};s.lineCap=s.lineJoin=`round`,s.fillStyle=o?`#808080`:r,s.fillRect(0,0,e,t);let d={g:s,data:o,W:e,H:t,rnd:l,wrap:u,X:t=>t*e,Y:e=>(1-e)*t,line(e,t,n,r,i){let a=o?r:n;a&&u(()=>{s.strokeStyle=a,s.lineWidth=t,s.setLineDash(i||[]),s.beginPath(),e.forEach(([e,t],n)=>n?s.lineTo(e,t):s.moveTo(e,t)),s.stroke(),s.setLineDash([])})},fold(e,t,n,r,i,a){let c=Math.cos(r),d=Math.sin(r),f=(l()-.5)*n*.35,p=r=>Array.from({length:9},(i,a)=>{let o=a/8*2-1,s=f*(1-o*o)+r*(1-o*o);return[e+c*o*n/2-d*s,t+d*o*n/2+c*s]});u(()=>{for(let[e,t,n]of[[i*.55,o?`255,255,255`:`214,210,176`,.8],[-i*.35,o?`0,0,0`:`26,26,14`,1]])for(let r=0;r<6;r++){let c=p(e),l=i*(1-r/6.5);s.strokeStyle=`rgba(${t},${a*n*(o?.16:.045)})`,s.lineWidth=l,s.beginPath();let u=r*.09;c.forEach(([e,t],n)=>{let r=n/8;r<u||r>1-u||s.lineTo(e,t)}),s.stroke()}})},seam(e,t=14,n=`#cfc8a4`){d.line(e,t*1.5,`rgba(20,20,10,.20)`,`rgba(0,0,0,.25)`),d.line(e,t,`rgba(255,255,230,.06)`,`rgba(255,255,255,.34)`),d.line(e,2,`rgba(10,10,4,.6)`,`rgba(0,0,0,.6)`);for(let r of[-1,1]){let i=e.map(([n,i],a)=>{let o=e[Math.max(0,a-1)],s=e[Math.min(e.length-1,a+1)],c=Math.hypot(s[0]-o[0],s[1]-o[1])||1;return[n-(s[1]-o[1])/c*t*.36*r,i+(s[0]-o[0])/c*t*.36*r]});d.line(i,2.6,n,`rgba(255,255,255,.75)`,[7,6])}},patch(e,t,n,r,i,a,c=.3){u(()=>{s.fillStyle=o?`rgba(0,0,0,.30)`:`rgba(0,0,0,.28)`,s.beginPath(),s.roundRect(e-n/2-4,t-r/2-3,n+8,r+9,i),s.fill(),s.fillStyle=o?`rgba(255,255,255,${c})`:a,s.beginPath(),s.roundRect(e-n/2,t-r/2,n,r,i),s.fill(),s.strokeStyle=o?`rgba(255,255,255,.8)`:`#c6bf9b`,s.lineWidth=2.6,s.setLineDash([7,6]);for(let a of[8,16])s.beginPath(),s.roundRect(e-n/2+a,t-r/2+a,n-a*2,r-a*2,Math.max(2,i-a)),s.stroke();s.setLineDash([])})},zip(e,t,n){let r=[[e,t],[e,n]];d.line(r,44,`rgba(34,34,24,.45)`,`rgba(255,255,255,.22)`);for(let r of[-17,17])d.line([[e+r,t],[e+r,n]],2.4,`#b9b28e`,`rgba(255,255,255,.7)`,[7,6]);d.line(r,15,`#23231d`,`rgba(0,0,0,.6)`),d.line(r,13,`#9a917a`,`rgba(255,255,255,.95)`,[3,6]),d.line(r,2,`#1c1b17`,`rgba(0,0,0,.7)`),u(()=>{s.fillStyle=o?`#fff`:`#b8b1a0`,s.beginPath(),s.roundRect(e-9,Math.min(t,n)+4,18,24,5),s.fill(),s.beginPath(),s.roundRect(e-5,Math.min(t,n)+26,10,34,4),s.fill()})},stain(n,r,i,a){for(let o=0;o<n;o++){let n=l()*e,o=l()*t,c=(.3+l()*.7)*r;u(()=>{let e=s.createRadialGradient(n,o,0,n,o,c);e.addColorStop(0,`rgba(${i},${a*l()})`),e.addColorStop(1,`rgba(${i},0)`),s.fillStyle=e,s.fillRect(n-c,o-c,c*2,c*2)})}},cloth(){if(o){s.globalAlpha=1;for(let n=0;n<t;n+=4)s.fillStyle=n&4?`rgba(255,255,255,.10)`:`rgba(0,0,0,.10)`,s.fillRect(0,n,e,2);for(let n=0;n<e;n+=4)s.fillStyle=n&4?`rgba(255,255,255,.08)`:`rgba(0,0,0,.08)`,s.fillRect(n,0,2,t)}else for(let n=0;n<9e3;n++)s.fillStyle=l()<.5?`rgba(0,0,0,.07)`:`rgba(255,255,230,.07)`,s.fillRect(l()*e,l()*t,5,2+l()*6)},hide(n){for(let r=0;r<n;r++){let n=l()*e,r=l()*t,i=l()*e0,a=4+l()*9;s.strokeStyle=o?`rgba(0,0,0,${.1+l()*.22})`:`rgba(${l()<.6?`0,0,0`:`220,180,130`},${l()*.1})`,s.lineWidth=1.2,s.beginPath(),s.moveTo(n,r),s.lineTo(n+Math.cos(i)*a,r+Math.sin(i)*a),s.stroke()}}};i(d)},{data:o,repeat:[1,1]}),s=o(!1),c=o(!0);for(let e of[s,c])e.wrapS=e.wrapT=ur,e.anisotropy=8;return{map:s,bumpMap:c}}var n0=`#74755a`,r0=`#5d5f49`,i0=`#4a3626`,a0=(e,t,n=0,r=1)=>[[e.X(n),e.Y(t)],[e.X(r),e.Y(t)]],o0=(e,t,n,r,i=0)=>Array.from({length:17},(a,o)=>[e.X(t)+Math.sin(o/16*3.1416)*i,e.Y(n+(r-n)*o/16)]),s0=(e,t,n,r,i)=>{let{X:a,Y:o}=e,s=r*e.W,c=i*e.H;e.patch(a(t),o(n),s,c,34,r0,.22);for(let r=-c/2+34;r<c/2-24;r+=25)e.line([[a(t)-s/2+24,o(n)+r],[a(t)+s/2-24,o(n)+r]],12,`rgba(255,255,220,.05)`,`rgba(255,255,255,.35)`),e.line([[a(t)-s/2+24,o(n)+r+12],[a(t)+s/2-24,o(n)+r+12]],4,`rgba(0,0,0,.42)`,`rgba(0,0,0,.65)`)};function c0(){return t0(1024,2048,71,n0,e=>{let{X:t,Y:n,rnd:r,W:i,H:a}=e;e.cloth(),e.stain(26,260,`52,54,38`,.34),e.stain(14,200,`186,182,150`,.2);for(let t=0;t<46;t++){let t=.04+r()*.9;e.fold(r()*i,n(t),170+r()*330,(r()-.5)*1.1,26+r()*30,.55+r()*.5)}for(let i=0;i<16;i++)e.fold(t(.75)+(r()-.5)*200,n(.5+(r()-.5)*.17),240+r()*260,(r()-.5)*.5,28,1.1);e.seam(o0(e,.005,0,1,10)),e.seam(o0(e,.5,0,1,-14)),s0(e,.25,.52,.3,.15),e.zip(t(.36),n(.74),n(.955)),e.patch(t(.12),n(.735),190,170,14,n0,.26),e.line([[t(.12)-86,n(.735)-30],[t(.12)+86,n(.735)-30]],3,`rgba(0,0,0,.6)`,`rgba(0,0,0,.7)`);for(let r of[-46,0,46])e.line([[t(.12)+r,n(.735)-30],[t(.12)+r,n(.735)+66]],2.4,`#c6bf9b`,`rgba(255,255,255,.7)`,[7,6]);for(let t of[.3,.955])e.seam(a0(e,t));for(let t=0;t<i;t+=16)e.line([[t,n(.965)],[t,n(1)]],8,`rgba(0,0,0,.22)`,`rgba(255,255,255,.4)`);for(let t=0;t<60;t++)e.fold(r()*i,n(.925+r()*.02),70+r()*60,1.57+(r()-.5)*.5,14,.8)})}function l0(){return t0(1024,2048,113,n0,e=>{let{X:t,Y:n,rnd:r,W:i}=e;e.cloth(),e.stain(30,280,`50,52,36`,.36),e.stain(16,220,`186,182,150`,.2);for(let t=0;t<40;t++)e.fold(r()*i,n(.02+r()*.95),200+r()*380,r()-.5,30+r()*34,.5+r()*.55);for(let i=0;i<18;i++){let i=r()-.5;e.fold(t(.25+i*.55),n(.5-Math.abs(i)*.12+r()*.05),220+r()*240,i*1.6,30,1)}for(let i=0;i<14;i++)e.fold(t(.25)+(r()-.5)*420,n(.1+r()*.16),300+r()*260,(r()-.5)*.6,34,1.1);e.seam(o0(e,.005,0,1,16)),e.seam(o0(e,.5,0,1,-16)),s0(e,.27,.655,.3,.15),e.seam(a0(e,.565)),e.seam(a0(e,.755)),e.zip(t(.4),n(.08),n(.42));{let r=t(.117),i=n(.03),a=n(.97);for(let t of[-1,1])e.seam([[r+t*62,i],[r+t*62,a]],12);for(let t=i,n=0;t>a+30;t-=44,n++)for(let n of[-1,1])e.line([[r+n*50,t],[r-n*50,t-44]],7,`rgba(0,0,0,.4)`,`rgba(0,0,0,.4)`),e.line([[r+n*50,t-2],[r-n*50,t-46]],5,`#c9c3a6`,`#fff`),e.wrap(()=>{e.g.fillStyle=e.data?`#fff`:`#a9a28c`,e.g.beginPath(),e.g.arc(r+n*52,t,7,0,e0),e.g.fill(),e.g.fillStyle=e.data?`#000`:`#1b1b15`,e.g.beginPath(),e.g.arc(r+n*52,t,3,0,e0),e.g.fill()})}})}function u0(){return t0(256,512,29,i0,e=>{let{X:t,Y:n,rnd:r,W:i}=e;e.stain(12,90,`20,12,8`,.5),e.stain(8,70,`146,104,66`,.32),e.hide(900);for(let[r,i,a]of[[.585,5,13],[.81,4,11]]){e.stain(0,0,``,0);for(let o=0;o<i;o++){let s=n(r)+(o-(i-1)/2)*a;e.line([[t(.07),s+2],[t(.16),s],[t(.34),s],[t(.43),s+2]],a*.62,`rgba(178,130,86,.20)`,`rgba(255,255,255,.75)`),e.line([[t(.06),s+a/2+1],[t(.44),s+a/2+1]],3,`rgba(0,0,0,.55)`,`rgba(0,0,0,.8)`)}for(let i of[-7,0,6])e.line([[t(.57),n(r)+i-2],[t(.75),n(r)+i+2],[t(.93),n(r)+i-2]],i?2:3.5,`rgba(0,0,0,.5)`,`rgba(0,0,0,.75)`)}for(let t of[0,.5])e.seam(o0(e,t,0,.93),9,`#a98f66`);e.seam([[t(0),n(.91)],[t(.25),n(.885)],[t(.5),n(.91)],[t(.75),n(.8)],[t(1),n(.91)]],8,`#a98f66`);for(let t=0;t<10;t++)e.fold(r()*i,n(.05+r()*.4),50+r()*60,(r()-.5)*.8,8,.8)},1)}function d0(){return t0(1024,512,47,i0,e=>{let{X:t,Y:n,rnd:r,W:i}=e;e.stain(20,150,`20,12,8`,.45),e.stain(14,110,`146,104,66`,.3),e.hide(2600);for(let t of[.16,.25,.34]){e.line(o0(e,t,.3,.9,(t-.25)*60),20,`rgba(178,130,86,.12)`,`rgba(255,255,255,.30)`),e.line(o0(e,t,.3,.9,(t-.25)*60),4,`rgba(0,0,0,.45)`,`rgba(0,0,0,.6)`);for(let n of[-8,8])e.line(o0(e,t,.3,.9,(t-.25)*60).map(([e,t])=>[e+n,t]),2.4,`#a98f66`,`rgba(255,255,255,.8)`,[7,6])}for(let r=0;r<4;r++)e.line([[t(.07),n(.93-r*.028)],[t(.43),n(.93-r*.028)]],9,`rgba(178,130,86,.16)`,r&1?`rgba(0,0,0,.4)`:`rgba(255,255,255,.5)`);e.patch(t(.75),n(.55),370,330,80,`#38281c`,.24);for(let[r,i,a,o]of[[.6,.74,.9,.6],[.62,.6,.84,.3],[.7,.86,.74,.24]])e.line([[t(r),n(i)],[t((r+a)/2+.02),n((i+o)/2+.05)],[t(a),n(o)]],5,`rgba(0,0,0,.45)`,`rgba(0,0,0,.7)`);for(let t of[0,.5])e.seam(o0(e,t,0,1),13,`#a98f66`);for(let t=0;t<70;t++)e.fold(r()*i,n(.1+r()*.1),50+r()*40,1.57+(r()-.5)*.5,13,.9);for(let t of[.07,.22])e.line(a0(e,t),2.6,`#a98f66`,`rgba(255,255,255,.7)`,[7,6]);for(let t=0;t<16;t++)e.fold(r()*i,n(.3+r()*.6),70+r()*110,(r()-.5)*1.4,14,.7)},1)}var K=(e=0,t=0,n=0)=>new I(e,t,n),f0=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),p0=e=>(e=f0(e))*e*(3-2*e),m0=K(0,1,0),h0=.31,g0=.312,_0=.05,v0=class{constructor(e,t,{n=16,seg:r=4,bend:i=7,rad:a,cut:o=.06,folds:s=.06,wide:c=1,uv:l=[1,1],drape:u=null}){this.J=t,this.n=n,this.cut=o,this.rad=a,this.folds=s,this.wide=typeof c==`number`?()=>c:c,this.drape=u,this.twist=0,this.rows=(t-1)*r+(t-2)*i+1,this.seg=r,this.bend=i,this.uv=l;let d=this.rows,f=this.g=new di,p=[];f.setAttribute(`position`,new ni(new Float32Array(d*(n+1)*3),3)),f.setAttribute(`normal`,new ni(new Float32Array(d*(n+1)*3),3)),f.setAttribute(`uv`,new ni(new Float32Array(d*(n+1)*2),2));for(let e=0;e<d-1;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,i=r+n+1;p.push(r,i,r+1,r+1,i,i+1)}f.setIndex(p),this.c=Array.from({length:d},()=>K()),this.k=new Float32Array(d),this.v=new Float32Array(d),this.t=K(),this.b=K(),this.w=K(),this.d=K();let m=this.mesh=new H(f,e);m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1}set(e,t){let{c:n,k:r,seg:i,bend:a,rows:o,n:s}=this,c=e.length,l=0,u=[],d=0;for(let t=0;t<c-1;t++)u.push(e[t].distanceTo(e[t+1])),d+=u[t];let f=e=>e<=0||e>=c-1?0:Math.min(this.cut,u[e-1]*.48,u[e]*.48),p=0;for(let t=0;t<c-1;t++){let o=f(t)/u[t],s=1-f(t+1)/u[t];for(let a=+!!t;a<=i;a++){let c=o+(s-o)*a/i;n[l].lerpVectors(e[t],e[t+1],c),r[l]=0,this.v[l++]=(p+c*u[t])/d}if(p+=u[t],t<c-2){let i=f(t+1),o=1-i/u[t],s=i/u[t+1],c=this.p0??=K(),m=this.p1??=K();c.lerpVectors(e[t],e[t+1],o),m.lerpVectors(e[t+1],e[t+2],s);let h=1-this.t.subVectors(e[t+1],e[t]).normalize().dot(this.d.subVectors(e[t+2],e[t+1]).normalize());for(let o=1;o<=a;o++){let s=o/a,u=1-s;n[l].set(0,0,0).addScaledVector(c,u*u).addScaledVector(e[t+1],2*u*s).addScaledVector(m,s*s),r[l]=h*Math.sin(s*3.1416),this.v[l++]=(p+(s*2-1)*i)/d}}}let m=this.g.attributes.position.array,h=this.g.attributes.normal.array,g=this.g.attributes.uv.array,{t:_,b:v,w:y,d:b}=this,x=0,S=0;for(let e=0;e<o;e++){_.subVectors(n[Math.min(o-1,e+1)],n[Math.max(0,e-1)]).normalize(),v.copy(t).addScaledVector(_,-t.dot(_)).normalize(),y.crossVectors(v,_);let i=this.v[e],a=this.wide(i),c=this.drape?this.drape(i):0,l=i*d;if(this.twist){let e=this.twist*y0(i),t=Math.cos(e),n=Math.sin(e);b.copy(v),v.multiplyScalar(t).addScaledVector(y,n),y.multiplyScalar(t).addScaledVector(b,-n)}let u=this.rad(i),f=(this.rad(Math.min(1,i+.012))-this.rad(Math.max(0,i-.012)))/(.024*d),p=Math.sin(i*d*420)*this.folds;for(let t=0;t<=s;t++){let o=t/s*6.28319,C=Math.cos(o),w=Math.sin(o),T=o*2+l*78,E=o*3-l*112+1.3,D=o*5+l*55+4,O=1+p*r[e]*f0(.5-.9*w)+.01*Math.sin(o*3+i*19)+c*(Math.sin(T)+.7*Math.sin(E)+.4*Math.sin(D)),k=c?c*(2*Math.cos(T)+2.1*Math.cos(E)+2*Math.cos(D)):0,A=c?c*u*(78*Math.cos(T)-78*Math.cos(E)+22*Math.cos(D)):0,j=u*O;b.copy(v).multiplyScalar(C*a).addScaledVector(y,w),m[x]=n[e].x+b.x*j,m[x+1]=n[e].y+b.y*j,m[x+2]=n[e].z+b.z*j,b.copy(v).multiplyScalar(C/a+w*k).addScaledVector(y,w-C*k).addScaledVector(_,-f-A-Math.cos(i*d*420)*this.folds*r[e]*f0(.5-.9*w)*2.4).normalize(),h[x]=b.x,h[x+1]=b.y,h[x+2]=b.z,x+=3,g[S++]=t/s*this.uv[0]+(this.uv[2]||0),g[S++]=i*this.uv[1]}}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=this.g.attributes.uv.needsUpdate=!0}},y0=e=>p0((e-.52)/.44),b0=(e,t,n)=>Math.exp(-(((e-t)/n)**2)),x0=(...e)=>t=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let r=e[n],i=e[n+1];return r[1]+(i[1]-r[1])*p0((t-r[0])/(i[0]-r[0]))},S0=[[-.0315,.001,-.088,.041,.026,.022,.0112],[-.0105,.0035,-.093,.045,.029,.023,.0114],[.0105,.002,-.09,.042,.027,.022,.011],[.03,-.003,-.081,.033,.021,.019,.0101]],C0={rest:[[.35,.45,.25,.03],[.45,.5,.3,0],[.5,.55,.3,-.03],[.55,.55,.3,-.07],[.45,.35,.25,.2]],stick:[[.95,.85,.45,.02],[1.25,1.25,.7,0],[1.3,1.3,.75,0],[1.3,1.25,.75,0],[.95,.75,.35,.45]],thr:[[1,.95,.5,.03],[1.1,1.05,.6,0],[1.15,1.1,.6,0],[1.2,1.1,.6,-.03],[.75,.8,.3,.35]],point:[[.1,.16,.1,0],[1.05,1.35,.7,0],[1.2,1.45,.8,0],[1.25,1.45,.8,0],[.95,.75,.55,.6]],pinch:[[.55,.62,.28,.02],[.72,.8,.45,0],[.95,1,.55,0],[1.05,1.05,.6,-.03],[.8,.62,.2,.32]]},w0=e=>e.flat(),T0=class{constructor(e,t){this.s=e;let n=this.g=new z;this.fing=S0.map(e=>{let n=x0([0,e[6]*1.18],[.3,e[6]*1.1],[.56,e[6]*.98],[.8,e[6]*.92],[.93,e[6]*.86],[1,.0015]);return new v0(t.finger,5,{n:16,seg:3,bend:5,cut:.01,folds:.1,uv:[1,1],wide:1.03,rad:e=>n(e)*(1+.055*b0(e,.585,.05)+.05*b0(e,.81,.04)-.035*b0(e,.7,.05))})}),this.th=new v0(t.finger,5,{n:16,seg:3,bend:5,cut:.012,folds:.1,uv:[1,1],rad:x0([0,.02],[.32,.0165],[.62,.0128],[.86,.0118],[.94,.01],[1,.0015])});for(let e of[...this.fing,this.th])n.add(e.mesh);{let r=[],i=[],a=[],o=x0([0,.0285],[.25,.03],[.6,.0415],[.88,.044],[1,.04]),s=x0([0,.0245],[.3,.0215],[.7,.0165],[.92,.0135],[1,.009]);for(let t=0;t<=14;t++)for(let n=0;n<=28;n++){let a=t/14,c=n/28*6.28319,l=Math.cos(c),u=Math.sin(c),d=Math.sign(l)*Math.abs(l)**.8,f=Math.sign(u)*Math.abs(u)**.85,p=f0(-l)*f0(1-Math.abs(a-.42)*2.4),m=u>0?.0022*f0((a-.72)*6)*(.5+.5*Math.cos((d*o(a)+.0105)/.0208*6.283)):0;r.push(e*d*(o(a)+p*.004),f*s(a)+m-(u<0?p*.006:0)+.002*a,.012-a*.11),i.push(n/28,a)}for(let t=0;t<14;t++)for(let n=0;n<28;n++){let r=t*29+n,i=r+28+1;e<0?a.push(r,r+1,i,r+1,i+1,i):a.push(r,i,r+1,r+1,i,i+1)}let c=r.length/3;r.push(0,.002,-.101),i.push(0,0);for(let t=0;t<28;t++){let n=406+t;e<0?a.push(n,n+1,c):a.push(n,c,n+1)}let l=new di;l.setAttribute(`position`,new B(r,3)),l.setAttribute(`uv`,new B(i,2)),l.setIndex(a),l.computeVertexNormals();let u=new H(l,t.palm);u.castShadow=u.receiveShadow=!0,n.add(u)}{let r=[];for(let e=0;e<=12;e++){let t=-.25+e/12*3.64;r.push(K(Math.cos(t)*.0425,Math.sin(t)*.0208+.001,-.05))}let i=new di,a=[],o=[];r.forEach((e,t)=>{if(a.push(e.x,e.y,e.z-.008,e.x,e.y,e.z+.008),t){let e=t*2;o.push(e-2,e-1,e,e-1,e+1,e)}}),i.setAttribute(`position`,new B(a,3)),i.setAttribute(`uv`,new B(new Float32Array(a.length/3*2),2)),i.setIndex(o),i.computeVertexNormals();let s=new H(i,t.web);s.castShadow=s.receiveShadow=!0,n.add(s);let c=O(.017,.0028,.021,t.st,e*.008,.0224,-.05,n);c.rotation.z=-e*.08,O(.01,.0034,.012,t.blk,e*.008,.0226,-.05,n).rotation.z=-e*.08}{let n=this.ring=new z;for(let[e,r,i,a]of[[.036,.013,.009,t.dst],[.0385,.003,.011,t.st],[.0362,-.0065,.008,t.dst]])A(e,e,i,a,0,0,r,n,36).rotation.x=1.5708;O(.012,.009,.016,t.red,e*.012,.0395,.003,n);for(let e of[2.2,3.9,5.6]){let r=O(.009,.006,.007,t.dst,Math.sin(e)*.0395,Math.cos(e)*.0395,.003,n);r.rotation.z=-e}let r=x0([0,.0345],[.25,.0335],[.62,.029],[.9,.0288],[.97,.0296],[1,.027]);this.cuff=new v0(t.glove,3,{n:28,seg:9,bend:14,cut:.034,folds:.03,uv:[2,1],wide:e=>1+.15*p0((e-.15)/.7),rad:e=>r(e)*(1+.04*Math.sin(e*44)*f0((.84-e)*8)*f0(e*14))})}this.p=w0(C0.rest),this.tip=K(),this.pt=K(),this.shown=null,this.pose(this.p)}bones(e,t,n){let r=this.s,i=S0[t],a=t*4,o=0,s=-r*e[a+3],c=n;c[0].set(r*i[0]*.93,i[1]-.001,i[2]+.026),c[1].set(r*i[0],i[1],i[2]);for(let t=0;t<3;t++){o+=e[a+t];let n=Math.cos(o),r=i[3+t];c[t+2].copy(c[t+1]).add(this.w0.set(Math.sin(s)*n*r,-Math.sin(o)*r,-Math.cos(s)*n*r))}return c}thumb(e,t){let n=this.s,[r,i,a,o]=e.slice(16),s=this.w0,c=this.w1??=K();s.set(-n*Math.cos(r)*.8,-Math.sin(i)*.9,-.35-Math.sin(r)*.75).normalize(),c.set(n*.75,-.45,-.45).addScaledVector(s,0).normalize(),t[0].set(-n*.012,-.004,-.014),t[1].set(-n*.0285,-.009,-.032);let l=s.clone();for(let[e,n,r]of[[2,.036,a],[3,.03,o],[4,.024,.1]])t[e].copy(t[e-1]).addScaledVector(l,n),l.addScaledVector(c,r*.85).normalize();return t}pose(e){this.w0??=K();let t=this.sx??=K(this.s,0,0);this.P??=Array.from({length:5},()=>K());let n=this.shown;if(n){n=!0;for(let t=0;t<20;t++)if(Math.abs(this.shown[t]-e[t])>.0015){n=!1;break}}if(n)return;this.shown=e.slice();let r=K(1,0,0);this.fing.forEach((t,n)=>{t.set(this.bones(e,n,this.P),r),n||this.tip.copy(this.P[4])}),this.thumb(e,this.P),this.pt.copy(this.P[4]),this.th.set(this.P,K(.35,.8,-.1*t.x))}tipOf(e,t){let n=this.Q??=Array.from({length:5},()=>K()),r=this.bones(e,0,n)[4].clone();return t?r.lerp(this.thumb(e,n)[4],.5):r}},E0=(e,t)=>[e.x,e.y*Math.cos(t)-e.z*Math.sin(t),e.y*Math.sin(t)+e.z*Math.cos(t)],ev=(e,t,n,r,i,a)=>{let o=Math.hypot(e,n)-r,s=Math.max(i-t,t-a);return o>0&&s>0?Math.hypot(o,s):Math.max(o,s)},tv={lay:{s:1,pose:`rest`,P:[.012,.14,.055],E:[-.2,.42,0,`YXZ`],d:e=>Math.hypot(e.x,e.y)-.097},stick:{s:1,pose:`stick`,P:[.04,.076,.078],E:[.1,.16,-1.32,`YXZ`],d:e=>{let[t,n,r]=E0(K(e.x,e.y-.014,e.z),.12);return Math.min(ev(t,n,r/1.22,.0243,0,.163),ev(e.x,e.z,e.y,.015,-.018,.018))}},grip:{s:-1,pose:`stick`,P:[-.04,.056,.08],E:[.1,-.1,1.32,`YXZ`],d:e=>{let[t,n,r]=E0(e,.1);return Math.min(ev(t,n,r/1.2,.0232,.02,.133),ev(e.x,e.y,e.z,.031,0,.012),e.y)}},thr:{s:-1,pose:`thr`,P:[-.026,-.112,.172],E:[1.18,0,0,`XYZ`],d:e=>Math.min(ev(e.y,e.x,e.z-.148,.0178,-.083,.027),ev(e.x,e.z,e.y,.0062,0,.14),ev(e.x+.056,e.z,e.y,.0062,0,.14))}};function nv(e,t){let n=new en().setFromEuler(new ut(...t.E)),r=K(...t.P),i=K(),a=e=>t.d(i.copy(e).applyQuaternion(n).add(r)),o=K(0,1,0).applyQuaternion(n),s=w0(C0[t.pose]),c=Array.from({length:5},()=>K()),l=K(),u=()=>{let t=1;for(let e of[-.03,-.015,0,.015,.03])for(let n=-.02;n>-.1;n-=.013)t=Math.min(t,a(l.set(e,-.0205,n)));for(let n of S0)t=Math.min(t,a(l.set(e.s*n[0],n[1],n[2]))-n[6]*1.15);return t};r.addScaledVector(o,.05);for(let e=0;e<160&&u()>5e-4;e++)r.addScaledVector(o,-5e-4);let d=(e,t,n)=>{let r=1;for(let i=1;i<=6;i++)r=Math.min(r,a(l.lerpVectors(e,t,i/6))-n);return r},f=[];for(let t=0;t<4;t++){let n=s.slice(t*4,t*4+3);for(let e=0;e<3;e++)s[t*4+e]=0;for(let r=0;r<3;r++){let i=-.45;for(;i<n[r]*1.12&&(s[t*4+r]=i,e.bones(s,t,c),!(d(c[r+1],c[r+2],S0[t][6]*(1.06-r*.06))<3e-4));i+=.02);s[t*4+r]=i-.02}e.bones(s,t,c),f.push(c.map(e=>e.clone()))}let p=1e9,m=s.slice(16),h=s.slice(16),g=K(),_=K();for(let t=0;t<9;t++)for(let n=0;n<9;n++)for(let r=0;r<6;r++)for(let i=0;i<6;i++){s[16]=-.2+t*.2,s[17]=-.5+n*.2,s[18]=r*.2,s[19]=i*.2,e.thumb(s,c);let a=0;for(let e=1;e<4;e++){let t=[0,.0165,.0132,.0122][e],n=d(c[e],c[e+1],t);a+=n<0?40*-n:e>1?n:0;for(let n=1;n<=3;n++){g.lerpVectors(c[e],c[e+1],n/3);for(let e of f)for(let n=1;n<4;n++){_.subVectors(e[n+1],e[n]);let r=f0(g.clone().sub(e[n]).dot(_)/_.lengthSq());a+=25*Math.max(0,t+.0112-_.multiplyScalar(r).add(e[n]).distanceTo(g))}}}(a+=.002*(Math.abs(s[16]-h[0])+Math.abs(s[17]-h[1])+Math.abs(s[18]-h[2])+Math.abs(s[19]-h[3])))<p&&(p=a,m=s.slice(16))}for(let e=0;e<4;e++)s[16+e]=m[e];return{P:r,Q:n,p:s}}var rv={bat:1,gen:1,inv:1,oxy:1,pump:1,chill:1,brake:1,chute:1,gear:1,cycle:1,prof:1,satp:1},iv=class{constructor(e){this.K=e;let{G:t,body:n,M:r}=e,i=g(512,512,(e,t,n)=>{e.fillStyle=`#7f7f63`,e.fillRect(0,0,t,n),k(e,t,n,26,.3,`58,62,48`,150),k(e,t,n,12,.22,`176,176,150`,110),_(e,t,n,6e4,.1,`0,0,0`,`255,255,255`,1.4)},{repeat:[1,1]}),a=g(512,512,(e,t,n)=>{e.fillStyle=`#808080`,e.fillRect(0,0,t,n),k(e,t,n,70,.55,`0,0,0`,46),k(e,t,n,70,.55,`255,255,255`,46);for(let r=0;r<128;r++)e.fillStyle=`rgba(${r&1?`255,255,255`:`0,0,0`},.07)`,e.fillRect(0,r*4,t,2),e.fillRect(r*4,0,2,n)},{data:!0,repeat:[1,1]}),o=g(512,512,(e,t,n)=>{e.fillStyle=`#6e5b44`,e.fillRect(0,0,t,n),k(e,t,n,30,.35,`34,26,18`,130),k(e,t,n,14,.25,`150,126,96`,80),_(e,t,n,3e4,.12,`0,0,0`,`255,230,200`,1.6)},{repeat:[1,1]}),s=g(512,512,(e,t,n)=>{e.fillStyle=`#808080`,e.fillRect(0,0,t,n);for(let r=0;r<2600;r++){e.strokeStyle=`rgba(0,0,0,${.12+j()*.22})`,e.lineWidth=1,e.beginPath();let r=j()*t,i=j()*n,a=j()*6.3;e.moveTo(r,i),e.lineTo(r+Math.cos(a)*9,i+Math.sin(a)*9),e.stroke()}k(e,t,n,40,.4,`255,255,255`,30)},{data:!0,repeat:[1,1]}),c=this.suit=new ar({map:i,bumpMap:a,bumpScale:2.2,roughness:.93}),l=(e,t,n)=>new ar({...e,bumpScale:t,roughness:n}),u=l(c0(),5,.92),d=l(l0(),5,.92),f=l(u0(),3,.58),p=l(d0(),3,.58),m=new ar({map:o,bumpMap:s,bumpScale:1.6,roughness:.62,color:`#a08a78`});this.H={...r,glove:m,finger:f,palm:p,sleeve:u,trouser:d,suit:c,web:w(`#4a4c3a`,.88),lace:w(`#c9c3a6`,.85),hose:w(`#1d1f1e`,.7),boot:w(`#17171a`,.48,.12)},this.arms=[-1,1].map(e=>this.arm(e)),this.torso(),this.leg=[],this.own=[],this.legs(),this.q=K(),this.up=K(),this.inv=new ii,this.m=new ii,this.lean=0}arm(e){let{G:t}=this.K,n=this.H,r=new T0(e,n);t.add(r.g);let i=new v0(n.sleeve,3,{n:32,seg:14,bend:18,cut:.085,folds:.085,uv:[1,1],drape:e=>(.01+.016*b0(e,.5,.16)+.014*b0(e,.88,.05))*f0((1-e)*16),rad:x0([0,.082],[.16,.076],[.4,.063],[.52,.06],[.7,.056],[.9,.0425],[.965,.0375],[1,.035])});t.add(i.mesh,r.ring,r.cuff.mesh);let a=new v0(n.hose,3,{n:10,seg:14,bend:18,cut:.085,folds:0,rad:x0([0,5e-4],[.03,.0085],[.97,.0085],[1,5e-4])});t.add(a.mesh);let o=new ot(new Ce(.0011,.0011,1,5),n.lace,92);return o.castShadow=!0,o.frustumCulled=!1,t.add(o),{s:e,hand:r,sl:i,tube:a,lace:o,N:46,sh:K(e*.205,-.285,.135),el:K(),wr:K(),wq:new en,k:1,from:null,task:null,P:K(),Q:new en,pose:w0(C0[e<0?`thr`:`stick`])}}torso(){let{body:e}=this.K,t=this.H,n=this.tors=new z;e.add(n);{let e=[],r=[],i=[],a=x0([0,.175],[.3,.165],[.62,.205],[.84,.215],[.95,.15],[1,.085]),o=x0([0,.125],[.3,.115],[.65,.135],[.88,.105],[1,.075]);for(let t=0;t<=22;t++)for(let n=0;n<=40;n++){let i=t/22,s=n/40*6.28319,c=Math.cos(s),l=Math.sin(s),u=1+.012*Math.sin(i*60+c*4)*f0(1.2-i*1.5);e.push(Math.sign(c)*Math.abs(c)**.82*a(i)*u,-.8+i*.6+.02*Math.abs(c)*(i>.8?-1:0),.185-l*o(i)*u),r.push(n/40*4,i*3)}for(let e=0;e<22;e++)for(let t=0;t<40;t++){let n=e*41+t,r=n+40+1;i.push(n,n+1,r,n+1,r+1,r)}let s=new di;s.setAttribute(`position`,new B(e,3)),s.setAttribute(`uv`,new B(r,2)),s.setIndex(i),s.computeVertexNormals();let c=new H(s,t.suit);c.material.side=2,c.castShadow=c.receiveShadow=!0,n.add(c)}let r=(e,r,i=t.web)=>{let a=new Cn(e.map(e=>K(...e))),o=[],s=[],c=K();for(let e=0;e<=30;e++){let t=a.getPoint(e/30),n=a.getTangent(e/30);c.set(t.x,0,t.z-.185).normalize();let i=K().crossVectors(n,c).normalize().multiplyScalar(r/2);if(o.push(t.x-i.x,t.y-i.y,t.z-i.z,t.x+i.x,t.y+i.y,t.z+i.z),e){let t=e*2;s.push(t-2,t-1,t,t-1,t+1,t)}}let l=new di;l.setAttribute(`position`,new B(o,3)),l.setAttribute(`uv`,new B(new Float32Array(o.length/3*2),2)),l.setIndex(s),l.computeVertexNormals();let u=new H(l,i);u.material.side=2,u.castShadow=u.receiveShadow=!0,n.add(u)};for(let e of[-1,1])r([[e*.115,-.215,.2],[e*.11,-.235,.1],[e*.1,-.33,.046],[e*.085,-.47,.04],[e*.055,-.6,.052],[e*.018,-.685,.062]],.044),O(.048,.03,.008,t.dst,e*.097,-.375,.04,n).rotation.z=e*.12,O(.034,.009,.011,t.blk,e*.097,-.375,.038,n).rotation.z=e*.12,r([[e*.172,-.655,.18],[e*.13,-.675,.085],[e*.055,-.69,.06],[e*.01,-.69,.058]],.044);{let e=A(.036,.036,.014,t.st,0,-.688,.05,n,32);e.rotation.x=1.45;let r=A(.023,.023,.01,t.red,0,-.687,.041,n,28);r.rotation.x=1.45,O(.036,.007,.005,t.dst,0,-.687,.034,n)}O(.105,.078,.034,t.dst,0,-.52,.04,n),O(.085,.016,.003,t.blk,0,-.497,.0215,n);for(let e of[-1,0,1])A(.0088,.0098,.01,e?t.st:t.red,e*.03,-.532,.02,n,18).rotation.x=1.57;let i=new Cn([[-.05,-.525,.036],[-.092,-.53,.03],[-.14,-.56,.05],[-.18,-.625,.095],[-.196,-.7,.16]].map(e=>K(...e))),a=new ta(i,150,.0165,16),o=a.attributes.position,s=K(),c=K();for(let e=0;e<=150;e++){i.getPointAt(e/150,s);let t=1+.13*Math.sin(e*1.571);for(let n=0;n<=16;n++){let r=e*17+n;c.fromBufferAttribute(o,r).sub(s).multiplyScalar(t).add(s),o.setXYZ(r,c.x,c.y,c.z)}}a.computeVertexNormals();let l=new H(a,t.hose);l.castShadow=l.receiveShadow=!0,n.add(l);for(let[e,r,i,a]of[[-.146,-.567,.055,.8]]){let a=new H(new xt(.0185,.003,8,24),t.st);a.position.set(e,r,i),a.rotation.set(1,.7,0),n.add(a)}}bend(e){for(let t of this.leg){let[n,r,i]=t.L0,a=n.clone();a.y-=.12*e,a.z-=.25*e;let o=n.distanceTo(r)*(1-.14*e),s=r.distanceTo(i),c=i.clone().sub(a),l=c.length(),u=c.divideScalar(l),d=(l*l+o*o-s*s)/(2*l),f=Math.sqrt(Math.max(0,o*o-d*d)),p=r.clone().sub(n),m=p.addScaledVector(u,-p.dot(u)).normalize(),h=e?a.clone().addScaledVector(u,d).addScaledVector(m,f).add(K(Math.sign(r.x)*.036*e,0,0)):r,g=t.pts=[a,h,i];t.l.set(g,t.side),t.t.set(t.run(g),t.side);let _=(e,t,n,r,i)=>{let a=K().lerpVectors(t,n,.5),o=K().lerpVectors(r,i,.5);e.quaternion.setFromUnitVectors(n.clone().sub(t).normalize(),i.clone().sub(r).normalize()),e.position.copy(o).sub(a.applyQuaternion(e.quaternion))};_(t.th,n,r,a,h),_(t.sh,r,i,h,i)}}legs(){let{body:e}=this.K,t=this.H;for(let n of[-1,1]){let r=[K(n*.085,-.8,.16),K(n*.19,-.735,-.395),K(n*.16,-.99,-.556)],i=K(1,0,0),a=r.map(e=>e.clone()),o=new v0(t.trouser,3,{n:36,seg:22,bend:20,cut:.1,folds:.06,uv:n>0?[1,1]:[-1,1,.5],drape:e=>.009+.012*b0(e,.12,.12)+.012*b0(e,.58,.1),rad:x0([0,.1],[.2,.094],[.5,.081],[.63,.074],[.78,.068],[1,.054])});o.set(r,i),e.add(o.mesh),K(n*.058,.064,0);let s=new v0(t.hose,3,{n:10,seg:22,bend:20,cut:.1,folds:0,rad:x0([0,.009],[1,.009])}),c=e=>e.map((e,t)=>e.clone().add(K(n*[.066,.056,.04][t],[.074,.06,.04][t],[0,-.02,-.03][t])));s.set(c(r),i),e.add(s.mesh);let l=new z,u=new z;if(e.add(l,u),this.leg.push({s:n,l:o,t:s,run:c,th:l,sh:u,L0:a,side:i}),this.own.push(o.mesh,s.mesh,l,u),n<0){let e=O(.088,.01,.12,t.suit,n*.142,-.683,-.15,l);e.rotation.set(.095,0,n*-.06),O(.091,.006,.036,t.suit,n*.142,-.677,-.105,l).rotation.copy(e.rotation),A(.006,.006,.004,t.st,n*.142,-.673,-.114,l,16)}for(let[e,r,i]of[[-.89,-.488,.069]]){let a=new H(new xt(i,.0075,8,36),t.web);a.scale.z=2,a.position.set(n*.172,e,r),a.rotation.x=1.05,u.add(a)}let d=new H(new hi(.05,.15,10,24),t.boot);d.scale.set(.92,1,.8),d.rotation.x=Math.PI/2-.42,d.castShadow=d.receiveShadow=!0,d.position.set(n*.16,-1,-.625),e.add(d),A(.059,.061,.055,t.boot,n*.16,-.975,-.54,e,24).rotation.x=.45;for(let r=0;r<4;r++)O(.052,.0035,.006,t.lace,n*.16,-.952+r*.003-r*.01,-.585-r*.022,e).rotation.set(-.42,r%2?.28:-.28,0)}}show(e){for(let t of this.arms)for(let n of[t.hand.g,t.hand.ring,t.hand.cuff.mesh,t.sl.mesh,t.tube.mesh,t.lace])n.visible=e;this.on=e}home(e){let t=this.held??={stick:nv(this.arms[1].hand,tv.stick),thr:nv(this.arms[0].hand,tv.thr),grip:nv(this.arms[0].hand,tv.grip),lay:nv(this.arms[1].hand,tv.lay)},n=e.s<0?this.K.thr:this.K.stick,r=this.m.multiplyMatrices(this.inv,n.matrixWorld);this.e??=new ut;let i=this.hq??=new en;e.s<0?(e.P.copy(t.thr.P),i.copy(t.thr.Q)):(e.P.copy(t.stick.P),i.copy(t.stick.Q)),e.P.applyMatrix4(r),e.Q.setFromRotationMatrix(r).multiply(i);let a=e.s>0,o=a?t.stick:t.thr,s=a?t.lay:t.grip,c=p0(((this.lk||0)-(a?.6:.42))/.38);if(!c)return o.p;let l=a?this.thigh():this.m.multiplyMatrices(this.inv,this.K.grip.matrixWorld),u=this.gp??=K(),d=this.gq??=new en;u.copy(s.P).applyMatrix4(l),d.setFromRotationMatrix(l).multiply(s.Q),e.P.lerp(u,c),e.P.y+=Math.sin(c*3.1416)*.05,e.Q.slerp(d,c);let f=o.p,p=s.p,m=this.fR??=w0(C0.rest),h=Math.sin(c*3.1416)*.7,g=this.fM??=[];for(let e=0;e<20;e++){let t=f[e]+(p[e]-f[e])*c;g[e]=t+(m[e]-t)*h}return g}thigh(){let[e,t]=this.leg[1].pts,n=this.tz??=K(),r=this.tx??=K(),i=this.ty??=K(),a=.4,o=.1;return n.subVectors(e,t).normalize(),r.set(1,0,0),r.addScaledVector(n,-r.dot(n)).normalize(),i.crossVectors(n,r),r.multiplyScalar(Math.cos(o)).addScaledVector(i,Math.sin(o)),i.crossVectors(n,r),this.m.makeBasis(r,i,n).setPosition(e.x+(t.x-e.x)*a,e.y+(t.y-e.y)*a,e.z+(t.z-e.z)*a)}aim(e,t,n){let[r,i,a,o]=t.at,s=this.m.multiplyMatrices(this.inv,r.matrixWorld),c=this.n1??=K(),l=this.p1??=K(),u=this.d1??=K(),d=this.u1??=K(),f=this.r1??=K();l.set(i,a,o).applyMatrix4(s),c.set(0,0,1).transformDirection(s);let p=t.pinch,m=p?C0.pinch:C0.point;return u.copy(l).sub(e.sh).normalize().multiplyScalar(.75).addScaledVector(c,-1).normalize(),d.set(-e.s*(p?.55:.25),1,.6),d.addScaledVector(u,-d.dot(u)).normalize(),p&&(u.addScaledVector(d,.75).normalize(),d.addScaledVector(u,-d.dot(u)).normalize()),f.crossVectors(d,u).negate(),this.mx??=new ii,this.mx.makeBasis(f,d,u.negate()),e.Q.setFromRotationMatrix(this.mx),t.tip??=e.hand.tipOf(w0(m),p),e.P.copy(t.tip).applyQuaternion(e.Q).negate().add(l).addScaledVector(c,.035*(1-n)+(p?.004:0)),p&&e.P.addScaledVector(d,(t.dir||0)*.01*(n-.5)),m}reach(e,t,n,r,i=1){if(!this.on||!t)return n?.();let a=this.arms[+(r>0)];if(a.task?.fn){let e=a.task.fn;a.task.fn=null,e()}let o=a.task&&a.task.id===e&&a.t<1.2;a.from={P:a.wr.clone(),Q:a.wq.clone(),p:a.hand.p.slice()},a.task={id:e,at:t,fn:n,pinch:!!rv[e],dir:1,go:(o?.1:.3)/i},a.t=0,a.back=!1}hold(e,t){let n=this.arms[+(e>0)];if(this.on&&(t||n.grip)){if(n.task?.fn){let e=n.task.fn;n.task.fn=null,e()}n.from={P:n.wr.clone(),Q:n.wq.clone(),p:n.hand.p.slice()},n.t=0,n.task=null,n.grip=t?{at:t,pinch:!0,dir:0}:null,n.back=!t}}busy(e){return!!this.arms[+(e>0)].task}update(e){let{G:t}=this.K;if(!this.on)return;t.updateWorldMatrix(!0,!0),this.inv.copy(t.matrixWorld).invert();let n=0;for(let t of this.arms){let r=t.task,i=t.hand,a,o=1;if(t.from&&(t.t+=e),r&&!t.back){let e=t.t/r.go;if(o=p0(e),a=this.aim(t,r,p0((e-.8)/.3)),e>=1.05&&r.fn){let e=r.fn;r.fn=null,e()}e>=1.05&&(this.touch=r.id),t.t>r.go+.26&&(t.from={P:t.wr.clone(),Q:t.wq.clone(),p:i.p.slice()},t.back=!0,t.t=0,o=0,this.touch===r.id&&(this.touch=null))}t.grip&&!r?(a=this.aim(t,t.grip,1),(o=p0(t.t/.4))>=1&&(t.from=null)):(!r||t.back)&&(a=this.home(t),t.back&&(o=p0(t.t/.42))>=1&&(t.back=!1,t.task=t.from=null));let s=w0(a);if(t.from&&o<1){let e=t.from.P.distanceTo(t.P);t.wr.lerpVectors(t.from.P,t.P,o),t.wr.z+=Math.sin(o*3.1416)*Math.min(.07,e*.16),t.wr.y+=Math.sin(o*3.1416)*Math.min(.03,e*.06),t.wq.slerpQuaternions(t.from.Q,t.Q,o);let n=Math.sin(o*3.1416)*.45,r=this.rest??=w0(C0.rest);for(let e=0;e<20;e++){let a=t.from.p[e]+(s[e]-t.from.p[e])*o;i.p[e]=a+(r[e]-a)*n}}else{t.wr.copy(t.P),t.wq.copy(t.Q);for(let e=0;e<20;e++)i.p[e]=s[e]}i.g.position.copy(t.wr),i.g.quaternion.copy(t.wq),i.pose(i.p),n=Math.max(n,this.solve(t))}this.lean+=(n-this.lean)*Math.min(1,e*9),this.tors.rotation.x=(this.la||0)-this.lean*.55,this.tors.position.set(0,this.ly||0,(this.lz||0)-this.lean*.12)}lie(e,t,n,r){this.lk=e,this.bend(e),this.la=t,this.ly=n,this.lz=r;let i=Math.cos(t),a=Math.sin(t);for(let t of this.arms){let o=t.sh0??=t.sh.clone();t.sh.set(o.x,o.y*i-o.z*a+n,o.y*a+o.z*i+r),t.sh.x+=t.s*.03*e,t.sh.y-=.03*e,t.sh.z+=.085*e}}clear(e,t,n,r,i,a,o){let s=this.f3??=K(),c=this.g3??=K(),l=this.E3??=K(),u=this.p3??=K(),d=e.s<0&&(this.lk||0)>.3;s.crossVectors(r,i);let f=1e9,p=0;for(let m=-24;m<=24;m++){let h=m*.1;c.copy(i).multiplyScalar(Math.cos(h)).addScaledVector(s,Math.sin(h)),l.copy(t).addScaledVector(r,a).addScaledVector(c,o);let g=h*h*4e-4;for(let r=1;r<14;r++){let i=r/14,a=i*2;a<1?u.lerpVectors(t,l,a):u.lerpVectors(l,n,a-1);let o=e.sl.rad(i)+.006,s=Math.abs(u.x),c=d&&u.z<-.07&&u.z>-.32,f=(c?.291:.317)-s,p=u.y+(c?.622:.615),m=u.z>.35||u.z<-.67?1:f>0&&p>0?Math.hypot(f,p):Math.max(f,p),h=Math.max(0,o-m)+Math.max(0,s+o-.56);g+=h*h*20}g<f&&(f=g,p=h)}e.th=e.th===void 0?p:e.th+(p-e.th)*.22,i.multiplyScalar(Math.cos(e.th)).addScaledVector(s,Math.sin(e.th)).normalize()}solve(e){let t=this.w1??=K(),n=this.s1??=K(),r=this.d2??=K(),i=this.e2??=K(),a=e.s;t.set(0,0,.01).applyQuaternion(e.wq).add(e.wr),n.copy(e.sh),r.subVectors(t,n);let o=r.length(),s=Math.max(0,o-.60334);s&&(n.addScaledVector(r,Math.min(.26,s)/o),r.subVectors(t,n),o=r.length());let c=Math.max(1,o/(.622*.985)),l=h0*c,u=g0*c;r.divideScalar(o);let d=(o*o+l*l-u*u)/(2*o),f=Math.sqrt(Math.max(1e-6,l*l-d*d));{let e=p0((t.y+.3)/.35),n=(this.lk||0)*(1-e);i.set(a*(.75+1.5*e+-.45*n),-1+.75*e+1.7*n,.25+.25*e)}i.addScaledVector(r,-i.dot(r)).normalize(),this.clear(e,n,t,r,i,d,f),e.el.copy(n).addScaledVector(r,d).addScaledVector(i,f);let p=this.sd??=K();p.crossVectors(r,i).normalize(),this.pp??=[K(),K(),K()];let m=this.pp;m[0].copy(n).addScaledVector(r,-.02),m[1].copy(e.el),this.wrist(e,t,p),m[2].copy(e.cf),e.sl.set(m,p);let h=e.sl.c,g=e.sl.rad,_=h.length,v=this.t2??=K(),y=this.b2??=K(),b=this.q2??=K(),x=this.u2??=K(),S=this.O??=new hn,C=this.line??=Array.from({length:_},()=>[K(),K(),K()]);for(let t=0;t<_;t++){if(v.subVectors(h[Math.min(_-1,t+1)],h[Math.max(0,t-1)]).normalize(),y.copy(p).addScaledVector(v,-p.dot(v)).normalize(),b.crossVectors(y,v),e.sl.twist){let n=e.sl.twist*y0(e.sl.v[t]),r=Math.cos(n),i=Math.sin(n);x.copy(y),y.multiplyScalar(r).addScaledVector(b,i),b.multiplyScalar(r).addScaledVector(x,-i)}let n=g(e.sl.v[t]),r=(e,r,i)=>e.copy(h[t]).addScaledVector(y,Math.cos(r)*n*i).addScaledVector(b,Math.sin(r)*n*i),i=a>0?3.75:-.62;r(C[t][0],i,1.09),r(C[t][1],i-.42,1.025),r(C[t][2],i+.42,1.025)}{let t=e.tube,n=_;for(let e=0;e<n;e++)t.c[e].copy(C[e][0]);this.skin(t,e.sl.v)}let w=(t,n,r)=>{let i=e.sl.v,a=0;for(;a<_-2&&i[a+1]<t;)a++;return r.lerpVectors(C[a][n],C[a+1][n],f0((t-i[a])/Math.max(1e-6,i[a+1]-i[a])))};for(let t=0;t<e.N;t++){let n=.1+.84*t/e.N,r=n+.84/e.N;for(let i of[0,1]){w(n,1+i,v),w(r,2-i,x),S.position.lerpVectors(v,x,.5).addScaledVector(b.subVectors(C[Math.min(_-1,n*_|0)][0],h[Math.min(_-1,n*_|0)]).normalize(),.0065),b.subVectors(x,v);let a=b.length();S.scale.set(1,a*1.02,1),S.quaternion.setFromUnitVectors(m0,b.divideScalar(a)),S.updateMatrix(),e.lace.setMatrixAt(t*2+i,S.matrix)}}return e.lace.instanceMatrix.needsUpdate=!0,s}wrist(e,t,n){let r=this.wf??=K(),i=this.wx??=K(),a=this.wy??=K(),o=this.wz??=K(),s=e.hand,c=this.wc??=[K(),K(),K()];r.subVectors(e.el,t).normalize(),(e.cf??=K()).copy(t).addScaledVector(r,_0),i.set(1,0,0).applyQuaternion(e.wq),a.copy(n).addScaledVector(r,-n.dot(r)).normalize(),o.crossVectors(a,r),i.addScaledVector(r,-i.dot(r));let l=Math.atan2(i.dot(o),i.dot(a));e.g0??=l;let u=l-e.g0;u-=Math.round(u/6.28319)*6.28319,u=Math.max(-1.6,Math.min(1.6,u))*.6,e.sl.twist=e.sl.twist+(u-e.sl.twist)*.3,o.set(0,0,1).applyQuaternion(e.wq),r.lerp(o,.22).normalize(),i.set(1,0,0).applyQuaternion(e.wq),a.crossVectors(r,i).normalize(),i.crossVectors(a,r),s.ring.position.copy(e.cf),s.ring.quaternion.setFromRotationMatrix((this.wm??=new ii).makeBasis(i,a,r)),c[0].copy(e.cf).addScaledVector(r,-.004),c[1].copy(t),c[2].copy(t).addScaledVector(o,-.03),i.set(1,0,0).applyQuaternion(e.wq),s.cuff.set(c,i)}skin(e,t){let n=e.g.attributes.position.array,r=e.g.attributes.normal.array,{c:i,n:a}=e,o=e.t,s=e.b,c=e.w,l=0;for(let u=0;u<e.rows;u++){o.subVectors(i[Math.min(e.rows-1,u+1)],i[Math.max(0,u-1)]).normalize(),s.set(.3,.1,1),s.addScaledVector(o,-s.dot(o)).normalize(),c.crossVectors(s,o);let d=e.rad(t[u]);for(let e=0;e<=a;e++){let t=e/a*6.28319,o=Math.cos(t),f=Math.sin(t);for(let[e,t]of[[0,`x`],[1,`y`],[2,`z`]]){let a=s[t]*o+c[t]*f;r[l+e]=a,n[l+e]=i[u][t]+a*d}l+=3}}e.g.attributes.position.needsUpdate=e.g.attributes.normal.needsUpdate=!0}},av=144,ov=20,sv=12,cv=2300,lv={};for(let e of`! 5F|" 07 00 07|# 14 7F 14 7F 14|% 23 13 08 64 62|& 36 49 56 20 50|' 07|( 1C 22 41|) 41 22 1C|* 2A 1C 7F 1C 2A|+ 08 08 3E 08 08|, 50 30|- 08 08 08 08|. 60 60|/ 20 10 08 04 02|0 3E 51 49 45 3E|1 42 7F 40|2 62 51 49 49 46|3 22 41 49 49 36|4 18 14 12 7F 10|5 27 45 45 45 39|6 3C 4A 49 49 30|7 01 71 09 05 03|8 36 49 49 49 36|9 06 49 49 29 1E|: 36 36|; 56 36|< 08 14 22 41|= 14 14 14 14|> 41 22 14 08|? 02 01 51 09 06|A 7C 12 11 12 7C|B 7F 49 49 49 36|C 3E 41 41 41 22|D 7F 41 41 41 3E|E 7F 49 49 49 41|F 7F 09 09 09 01|G 3E 41 49 49 7A|H 7F 08 08 08 7F|I 41 7F 41|J 20 40 41 3F 01|K 7F 08 14 22 41|L 7F 40 40 40 40|M 7F 02 0C 02 7F|N 7F 04 08 10 7F|O 3E 41 41 41 3E|P 7F 09 09 09 06|Q 3E 41 51 21 5E|R 7F 09 19 29 46|S 46 49 49 49 31|T 01 01 7F 01 01|U 3F 40 40 40 3F|V 1F 20 40 20 1F|W 3F 40 38 40 3F|X 63 14 08 14 63|Y 07 08 70 08 07|Z 61 51 49 45 43|° 06 09 09 06|← 08 1C 2A 08 08|→ 08 08 2A 1C 08|↑ 04 02 7F 02 04|↓ 10 20 7F 20 10`.split(`|`))lv[e[0]]=e.slice(2).split(` `).map(e=>parseInt(e,16));lv[`–`]=lv[`—`]=lv[`-`],lv[`’`]=lv[`'`];function uv(e,t){let n=[];for(let t of e.toUpperCase())t===` `?n.push(0,0):(n.length&&n.push(0),n.push(...lv[t]||lv[`?`]));return t?{key:t,c:[0,0,...n,0,0]}:{c:n}}var dv=e=>e.replace(/&nbsp;/g,` `).replace(/&lt;/g,`<`).replace(/&gt;/g,`>`).replace(/&amp;/g,`&`).split(/<kbd>|<\/kbd>/).flatMap((e,t)=>t%2?[uv(e,!0)]:e.replace(/<[a-z/][^>]*>/g,` `).split(/\s+/).filter(Boolean).map(e=>uv(e))),fv=3,pv=e=>e.reduce((e,t,n)=>e+t.c.length+(n?fv:0),0),mv=e=>!e.key&&e.c.at(-1)===96&&e.c.at(-2)===96;function hv(e){let t=pv(e),n=new Uint8Array(t*9),r=0;return e.forEach((e,i)=>{i&&(r+=fv),e.c.forEach((i,a)=>{for(let o=0;o<9;o++){let s=o>0&&i>>o-1&1;n[o*t+r+a]=e.key?+!s:s}}),r+=e.c.length}),[n,t,9]}function gv([e,t,n]){let r=new Uint8Array(t*n*4),i=(r,i)=>r<0||i<0||r>=t||i>=n?0:e[i*t+r];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let a=i(n,e),o=i(n,e-1),s=i(n,e+1),c=i(n-1,e),l=i(n+1,e),u=o!==s&&c!==l;[u&&c===o?c:a,u&&o===l?l:a,u&&c===s?c:a,u&&s===l?l:a].forEach((i,a)=>{r[(e*2+(a>>1))*t*2+n*2+(a&1)]=i})}return[r,t*2,n*2]}var _v=142;function vv(e){let t=0,n=1e9;for(let r=1;r<e.length;r++){let i=Math.max(pv(e.slice(0,r)),pv(e.slice(r)));if(i>_v)continue;let a=i-(mv(e[r-1])?40:0)+(e[r].key?40:0);a<n&&(n=a,t=r)}return t}var yv=e=>pv(e)<=_v||vv(e)>0;function bv(e){let t=dv(e),n=[];do{let e=t.length;if(!yv(t)){for(;e>1&&!yv(t.slice(0,e));)e--;for(let n=e;n>e/3;n--)if(mv(t[n-1])){e=n;break}t[e]?.key&&e>1&&e--}let r=t.slice(0,e),i=new Uint8Array(2880),a=([e,t,n],r)=>{let a=Math.max(0,av-t>>1);for(let o=0;o<n;o++)for(let n=0;n<Math.min(t,av);n++)i[(o+r)*av+n+a]=e[o*t+n]};if(t=t.slice(e),n.push(i),!r.length)break;if(pv(r)*2<=_v)a(gv(hv(r)),1);else if(pv(r)<=_v)a(hv(r),5);else{let e=vv(r);a(hv(r.slice(0,e)),1),a(hv(r.slice(e)),10)}}while(t.length);return n}var xv=class{constructor(){let e=this.cv=document.createElement(`canvas`);e.width=1728,e.height=240;let t=(e,t)=>{let n=document.createElement(`canvas`);n.width=n.height=sv;let r=n.getContext(`2d`);return r.fillStyle=e,r.beginPath(),r.roundRect(sv/2-t,sv/2-t,t*2,t*2,t*.7),r.fill(),n};this.on=t(`#f4f7ff`,sv*.43),this.off=document.createElement(`canvas`),this.off.width=e.width,this.off.height=e.height;let n=this.off.getContext(`2d`);n.fillStyle=`#060708`,n.fillRect(0,0,e.width,e.height),n.fillStyle=n.createPattern(t(`#17191c`,sv*.38),`repeat`),n.fillRect(0,0,e.width,e.height),this.s=null,this.n=av,this.A=[this.D=new Uint8Array(2880)],this.pg=0,this.draw(av)}draw(e){let t=this.cv.getContext(`2d`);t.drawImage(this.off,0,0);for(let n=0;n<ov;n++)for(let r=0;r<e;r++)this.D[n*av+r]&&t.drawImage(this.on,r*sv,n*sv)}show(e){let t=performance.now();if(e!==this.s){let n=(this.s??``).replace(/\d+/g,`0`)!==e.replace(/\d+/g,`0`);if(this.s=e,this.A=bv(e),this.pg=n?0:Math.min(this.pg,this.A.length-1),this.D=this.A[this.pg],n)this.t=t,this.n=0;else if(this.n>=av)return this.draw(av),!0}return this.A.length>1&&t-this.t>cv&&(this.pg=(this.pg+1)%this.A.length,this.D=this.A[this.pg],this.t=t,this.n=0),this.n>=av?!1:(this.n=Math.min(av,Math.ceil((t-this.t)/250*av)),this.draw(this.n),!0)}},Sv=-2.36,Cv=2e3,wv=(e,t)=>new yt(e,t),Tv=`#459fae`,Ev=`#ece5cb`,ey=[],ty=`РЛС,АРК,САУ,ИНС,СОУ,ТВ,АФА,СРО,ДИСС,СВС,БЦВМ,РВ,КУРС,АГД,ПВД,АНО,НАСОС,ГЕН.1,ГЕН.2,ТОПЛ,ШАССИ,ЩИТЫ,КОНД,СВЕТ,СПУ,ЭКРАН,РУЛИ,КИСЛ,ДАТЧ,ЗАПУСК,СЛИВ,СТЕКЛО,ОБОГР`.split(`,`);function ny(e,t,n=()=>{},r=Tv,i=Cv){let a=Math.round(e*i),o=Math.round(t*i),s={chips:[]};for(let e=0;e<a*o/26e3;e++){let e=j()<.62;s.chips.push([e?j()<.5?j()*14:a-j()*14:j()*a,(e&&j(),j()*o),.8+j()*(e?7:2.4),j()*3,j()])}let c=t=>(t+e/2)*i,l=e=>(t/2-e)*i,u=(e,t,n)=>n?new Proxy({text(t,n,r,a=.009,o,s=`center`,u=500){e.font=`${u} ${a*i}px Oswald`,e.textAlign=s,e.textBaseline=`middle`,e.fillStyle=`#fff`,e.fillText(t,c(n),l(r))},group(t,n,r,a,o){if(e.strokeStyle=`rgba(255,255,255,.35)`,e.lineWidth=.001*i,e.beginPath(),e.roundRect(c(t-r/2),l(n+a/2),r*i,a*i,.006*i),e.stroke(),o){e.font=`500 ${.0078*i}px Oswald`;let r=e.measureText(o).width+12;e.fillStyle=`#000`,e.fillRect(c(t)-r/2,l(n+a/2)-6,r,12),this.text(o,t,n+a/2,.0078)}}},{get:(e,t)=>e[t]??(()=>{})}):{px:i,X:c,Y:l,ao(n,r,a,o=.75){if(t)return;let s=a*i,u=e.createRadialGradient(c(n),l(r)+s*.1,s*.8,c(n),l(r)+s*.14,s*1.55);u.addColorStop(0,`rgba(6,10,10,${o*.8})`),u.addColorStop(.45,`rgba(6,10,10,${o*.22})`),u.addColorStop(1,`rgba(6,10,10,0)`),e.fillStyle=u,e.fillRect(c(n)-s*2,l(r)-s*2,s*4,s*4)},dial(n,r,a,o=11){e.strokeStyle=t?`#707070`:Ev,e.lineWidth=.0011*i;for(let t=0;t<o;t++){let i=-2.3+4.6*t/(o-1),s=t%5?.0035:.006;e.beginPath(),e.moveTo(c(n+Math.sin(i)*a),l(r+Math.cos(i)*a)),e.lineTo(c(n+Math.sin(i)*(a+s)),l(r+Math.cos(i)*(a+s))),e.stroke()}},hatch(n,r,a,o){if(e.save(),e.beginPath(),e.rect(c(n-a/2),l(r+o/2),a*i,o*i),e.clip(),e.fillStyle=t?`#8a8a8a`:`#b8922a`,e.fillRect(c(n-a/2),l(r+o/2),a*i,o*i),!t){e.strokeStyle=`#15140f`,e.lineWidth=o*i*.55;for(let t=-o;t<a+o;t+=o*1.3)e.beginPath(),e.moveTo(c(n-a/2+t),l(r-o/2)),e.lineTo(c(n-a/2+t+o),l(r+o/2)),e.stroke()}e.restore()},tag(n,r,a,o,s,u){te.met=!0,te.on&&(s=s.filter(e=>!/^[^А-Яа-яЁё]*[A-Za-z]{2}[^А-Яа-яЁё]*$/.test(e))),this.aoBox(n,r,a,o,.003,.6),e.fillStyle=t?`#a8a8a8`:u?`#8f2118`:`#a9aba2`,e.fillRect(c(n-a/2),l(r+o/2),a*i,o*i),s.forEach((a,d)=>{e.font=`${d?400:600} ${o/(s.length+.5)*.74*i}px Oswald`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=t?`#606060`:u?`#f0e6cc`:`#1b1d1c`,e.fillText(a,c(n),l(r+o/2-o*(d+.75)/(s.length+.5)))});for(let e of[-1,1])this.screw(n+e*(a/2-.003),r,.0014)},aoBox(n,r,a,o,s=.014,u=.8){if(!t){e.save(),e.shadowColor=`rgba(4,8,8,${u})`;{let t=e.getTransform().a;e.shadowBlur=s*i*1.6*t,e.shadowOffsetY=s*i*.3*t}e.fillStyle=`#050808`,e.fillRect(c(n-a/2),l(r+o/2),a*i,o*i),e.restore()}},text(n,r,a,o=.009,s=Ev,u=`center`,d=500){e.font=`${d} ${o*i}px Oswald`,e.textAlign=u,e.textBaseline=`middle`,t?(e.fillStyle=`#4a4a4a`,e.fillText(n,c(r),l(a))):(e.fillStyle=s,e.fillText(n,c(r),l(a)))},group(n,a,o,s,u){e.strokeStyle=t?`#6c6c6c`:`rgba(236,229,203,.62)`,e.lineWidth=.0011*i;let d=.006*i;if(e.beginPath(),e.roundRect(c(n-o/2),l(a+s/2),o*i,s*i,d),e.stroke(),u){e.font=`500 ${.0078*i}px Oswald`;let o=e.measureText(u).width+12;e.fillStyle=t?`#808080`:r,e.fillRect(c(n)-o/2,l(a+s/2)-6,o,12),this.text(u,n,a+s/2,.0078)}},seam(n,r,a,o){e.strokeStyle=t?`#161616`:`rgba(8,14,14,.9)`,e.lineWidth=.0016*i,e.strokeRect(c(n-a/2),l(r+o/2),a*i,o*i),t||(e.strokeStyle=`rgba(190,220,214,.18)`,e.lineWidth=8e-4*i,e.strokeRect(c(n-a/2)+3,l(r+o/2)+3,a*i,o*i))},screw(n,r,a=.0036){let o=a*i,s=(n*9173+r*3331)%3.14,u=c(n),d=l(r);if(!t){let t=e.createRadialGradient(u,d,o,u,d,o*2);t.addColorStop(0,`rgba(0,0,0,.6)`),t.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=t,e.fillRect(u-o*2,d-o*2,o*4,o*4)}e.beginPath(),e.arc(u,d,o,0,7);let f=e.createLinearGradient(u-o,d-o,u+o,d+o);f.addColorStop(0,t?`#d0d0d0`:`#a7aba6`),f.addColorStop(1,t?`#909090`:`#474b49`),e.fillStyle=f,e.fill(),e.strokeStyle=t?`#222`:`#0c0d0d`,e.lineWidth=o*.34,e.beginPath(),e.moveTo(u-Math.cos(s)*o*.85,d-Math.sin(s)*o*.85),e.lineTo(u+Math.cos(s)*o*.85,d+Math.sin(s)*o*.85),e.stroke()}},d=g(a,o,e=>{e.fillStyle=r,e.fillRect(0,0,a,o),k(e,a,o,26,.16,`18,62,66`,a*.22),k(e,a,o,12,.1,`190,206,190`,a*.16),_(e,a,o,a*o/170,.07);let t=e.createLinearGradient(0,0,0,o);t.addColorStop(0,`rgba(0,0,0,.35)`),t.addColorStop(.12,`rgba(0,0,0,0)`),t.addColorStop(.85,`rgba(0,0,0,0)`),t.addColorStop(1,`rgba(0,0,0,.4)`),e.fillStyle=t,e.fillRect(0,0,a,o),n(u(e,!1));for(let[t,n,r,i,a]of s.chips)e.save(),e.translate(t,n),e.rotate(i),e.fillStyle=a<.6?`#8d8f88`:`#6d6a3c`,e.beginPath(),e.ellipse(0,0,r,r*(.35+a*.5),0,0,7),e.fill(),e.strokeStyle=`rgba(8,14,14,.6)`,e.lineWidth=.8,e.stroke(),e.restore();for(let t=0;t<a*o/6e4;t++){e.strokeStyle=`rgba(205,214,204,${j()*.28})`,e.lineWidth=.5+j();let t=j()*a,n=j()*o,r=10+j()*70,i=j()*6.3;e.beginPath(),e.moveTo(t,n),e.lineTo(t+Math.cos(i)*r,n+Math.sin(i)*r),e.stroke()}k(e,a,o,18,.16,`16,12,8`,a*.08)}),f=g(a,o,e=>{e.fillStyle=`#808080`,e.fillRect(0,0,a,o);for(let t=0;t<a*o/90;t++){e.fillStyle=`rgba(${j()<.5?`0,0,0`:`255,255,255`},${j()*.1})`;let t=1+j()*2.5;e.fillRect(j()*a,j()*o,t,t)}n(u(e,!0));for(let[t,n,r]of s.chips)e.fillStyle=`#5c5c5c`,e.beginPath(),e.arc(t,n,r*.8,0,7),e.fill()},{data:!0}),p=g(a,o,e=>{e.fillStyle=`#000`,e.fillRect(0,0,a,o),n(u(e,!1,!0))}),m=new ar({map:d,bumpMap:f,bumpScale:1.4,roughness:.86,roughnessMap:iy(e,t),metalness:.1,emissiveMap:p,emissive:`#ffb070`,emissiveIntensity:0});return ey.push(m),m}var ry,iy=(e,t)=>{ry??=g(1024,1024,(e,t,n)=>{e.fillStyle=`#b4b4b4`,e.fillRect(0,0,t,n),k(e,t,n,34,.55,`96,96,96`,210),k(e,t,n,20,.5,`225,225,225`,160);for(let r=0;r<90;r++){let r=j()*t,i=j()*n,a=j()*6.3,o=9+j()*9;e.save(),e.translate(r,i),e.rotate(a),e.strokeStyle=`rgba(70,70,70,${.12+j()*.2})`,e.lineWidth=1.2;for(let t=2;t<o;t+=2.6)e.beginPath(),e.ellipse(0,0,t*.7,t,0,0,7),e.stroke();e.restore()}for(let r=0;r<260;r++){e.strokeStyle=`rgba(60,60,60,${j()*.3})`,e.lineWidth=.6+j()*1.4;let r=j()*t,i=j()*n;e.beginPath(),e.moveTo(r,i),e.lineTo(r+(j()-.5)*180,i+(j()-.5)*60),e.stroke()}_(e,t,n,3e4,.14)},{data:!0,repeat:[1,1]});let n=ry.clone();return n.repeat.set(e/.5,t/.5),n.offset.set(j(),j()),n.needsUpdate=!0,n},ay=(e,t,n,r,i)=>{let a=new H(ve(e,t,n),[i,i,i,i,r,i]);return a.castShadow=a.receiveShadow=!0,a};function oy(e){return g(640,640,t=>{let n=2.5;t.scale(n,n);let r=t.createRadialGradient(128,108,20,128,128,140);r.addColorStop(0,`#15171a`),r.addColorStop(1,`#090a0b`),t.fillStyle=r,t.fillRect(0,0,256,256),t.translate(128,128),t.textAlign=`center`,t.textBaseline=`middle`;let i=e.maj*(e.sub??5),a=t=>Sv+4.72*t/e.max;for(let[n,r,i]of e.arcs??[])t.strokeStyle=i,t.lineWidth=5,t.beginPath(),t.arc(0,0,116,a(n)-Math.PI/2,a(r)-Math.PI/2),t.stroke();for(let n=0;n<=i;n++){let r=Sv+4.72*n/i,a=n%(e.sub??5)===0;t.save(),t.rotate(r),t.fillStyle=Ev,t.fillRect(a?-2.1:-.9,-111,a?4.2:1.8,a?19:10),t.restore(),a&&!(e.skip&&n/(e.sub??5)%2)&&(t.fillStyle=Ev,t.font=`500 ${e.fs??24}px Oswald`,t.fillText(String(+(n/i*e.max/(e.div??1)).toFixed(1)),Math.sin(r)*74,-Math.cos(r)*74))}t.fillStyle=`#d6cfb6`,t.font=`500 14px Oswald`,t.fillText(e.label,0,45),t.font=`500 13px Oswald`,t.fillText(e.unit,0,61),t.font=`400 8.5px Oswald`,t.fillStyle=`rgba(214,207,182,.55)`,t.fillText(e.ser??`ГОСТ 1983`,0,96),e.lum&&(t.fillStyle=`#7dc9a4`,t.beginPath(),t.arc(0,-98,3,0,7),t.fill())})}var sy=e=>new it([[e*.985,-.006],[e*.985,.006],[e*1.02,.0125],[e*1.1,.0135],[e*1.17,.009],[e*1.2,0],[e*1.2,-.004]].map(e=>wv(...e)),56),cy=new I,ly=new I,uy=new I(0,1,0),dy=class{constructor(e){let t=this.make();if(e)this.parts=t;else for(;!t.next().done;);}*make(){let e=this.group=new z;e.position.copy(N);let t=this.M={blk:w(`#0c0d0e`,.62,.25),rub:w(`#0b0b0c`,.94),gm:w(`#24272a`,.38,.75),st:w(`#a2a6a2`,.28,.95),dst:w(`#5d625f`,.42,.85),alu:w(`#7d8480`,.5,.7),red:w(`#8e1a14`,.45,.1),yel:w(`#b08a1e`,.5,.1),brass:w(`#8a6d35`,.35,.9),side:w(`#3a8b99`,.6,.1),grn:w(`#4195a3`,.66,.1)};t.bolt=w(`#4a5f63`,.62,.45),t.eq=new ar({color:`#25292b`,roughness:.78,metalness:.1,bumpScale:1.4,bumpMap:g(256,256,(e,t,n)=>{e.fillStyle=`#888`,e.fillRect(0,0,t,n),_(e,t,n,16e3,.7,`0,0,0`,`255,255,255`,2.4)},{data:!0,repeat:[3,3]})}),t.leather=new ar({color:`#141312`,roughness:.78,bumpScale:2,bumpMap:g(512,512,(e,t,n)=>{e.fillStyle=`#777`,e.fillRect(0,0,t,n);for(let r=0;r<9e3;r++)e.fillStyle=`rgba(${j()<.5?`20,20,20`:`230,230,230`},${j()*.35})`,e.beginPath(),e.arc(j()*t,j()*n,1+j()*3.2,0,7),e.fill()},{data:!0,repeat:[6,1]})}),t.quilt=new ar({roughness:.97,bumpScale:5,map:g(512,512,(e,t,n)=>{e.fillStyle=`#343831`,e.fillRect(0,0,t,n),_(e,t,n,26e3,.16),e.strokeStyle=`rgba(0,0,0,.65)`,e.lineWidth=5;for(let t=-512;t<1024;t+=128)e.beginPath(),e.moveTo(t,0),e.lineTo(t+512,512),e.moveTo(t+512,0),e.lineTo(t,512),e.stroke()},{repeat:[5,3]}),bumpMap:g(512,512,(e,t,n)=>{let r=e.createImageData(t,n);for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=Math.abs(((n+e)/128%1+1)%1-.5)*2,a=Math.abs(((n-e)/128%1+1)%1-.5)*2,o=255*((1-i*i*i)*(1-a*a*a))**.5,s=(e*t+n)*4;r.data[s]=r.data[s+1]=r.data[s+2]=o,r.data[s+3]=255}e.putImageData(r,0,0)},{data:!0,repeat:[5,3]})});let n=(t,n,r,i,a=e)=>(t.position.set(n,r,i),a.add(t),t),r=this.panel=this.P=new z;r.position.set(0,-.396,-.795),r.rotation.x=-.13,e.add(r);let i=this.mon=new z,a=this.J=new z;r.add(i),i.add(a),i.position.y=-.145,a.position.y=.145;let o=1.16,s=.57;this.faces=[],this.needles={};let c=[[`spd`,-.45,.08,.068,{label:`СКОРОСТЬ`,unit:`SPEED · 1000 km/h`,max:14e3,maj:7,div:1e3,lum:1}],[`mach`,-.27,.092,.078,{label:`ЧИСЛО М`,unit:`MACH`,bug:1,max:12,maj:6,arcs:[[2.7,3.5,`#c9a227`],[5.3,6.4,`#c9a227`],[10.4,12,`#c22d1c`]],lum:1,fs:27}],[`alt`,.27,.092,.078,{label:`ВЫСОТА`,unit:`ALTITUDE · km`,bug:1,max:40,maj:8,arcs:[[33,37,`#3f9a58`]],lum:1}],[`temp`,.45,.08,.068,{label:`ОБШИВКА`,unit:`SKIN TEMP · 100 °C`,max:3e3,maj:6,div:100,arcs:[[2480,3e3,`#c22d1c`]],lum:1}],[`rpm1`,-.488,-.066,.042,{label:`ТРД 1`,unit:`JET 1 · %`,max:110,maj:11,skip:1,arcs:[[104,110,`#c22d1c`]]}],[`rpm2`,-.376,-.066,.042,{label:`ТРД 2`,unit:`JET 2 · %`,max:110,maj:11,skip:1,arcs:[[104,110,`#c22d1c`]]}],[`fuel`,-.264,-.066,.042,{label:`ВОДОРОД`,unit:`FUEL · %`,max:100,maj:5,arcs:[[0,12,`#c22d1c`]]}],[`o2`,.522,-.17,.035,{label:`КИСЛОРОД`,unit:`OXYGEN`,max:150,maj:5}],[`cab`,.522,-.07,.035,{label:`КАБИНА`,unit:`CABIN · km`,max:20,maj:5}]],l=[-.458,-.346,-.234,-.06,.06,.234,.346,.458],u=e=>.222-Math.max(0,Math.abs(e)-.172)*.11,d=[[`ram`,`ПРЯМОТОЧНЫЙ`,`RAMJET`],[`scram`,`ГИПЕРЗВУК`,`SCRAMJET`],[`ap`,`АВТОПИЛОТ`,`AUTOPILOT`],[`cam`,`ФОТО`,`CAMERA`],[`gear`,`ШАССИ`,`GEAR DOWN`],[`heat`,`ПЕРЕГРЕВ`,`OVERHEAT`,1],[`radar`,`ОБЛУЧЕНИЕ`,`ENEMY RADAR`,1],[`fuel`,`ОСТАТОК`,`LOW FUEL`,1]],f=[],p=[],m=(e,t)=>t.forEach(t=>f.push([e,...t]));yield;let h=ny(o,s,e=>{for(let[,t,n,r]of c){e.ao(t,n,r*1.2);for(let i=0;i<4;i++){let a=.785+i*1.5708;e.screw(t+Math.cos(a)*r*1.42,n+Math.sin(a)*r*1.42,r>.06?.0042:.003)}}e.ao(0,.092,.108),e.aoBox(0,-.145,.335,.245),e.aoBox(.345,-.121,.235,.2),e.aoBox(-.374,-.196,.366,.13),e.seam(-.374,-.144,.372,.262),e.seam(.522,-.12,.096,.212);for(let[t,n,r,i]of[[-.374,-.144,.372,.262],[.522,-.12,.096,.212]])for(let a of[-1,1])for(let o of[-1,1])e.screw(t+a*(r/2-.008),n+o*(i/2-.008),.0032);d.forEach((t,n)=>Math.abs(l[n])<.17&&e.aoBox(l[n],u(l[n]),.108,.036,.006)),e.text(`НАВИГАЦИЯ · NAV`,.33,-.0065,.0072),e.text(`17`,-.545,.196,.016,`#d8cfae`,`center`,700);for(let t of[-1,1])for(let n of[-.242,-.002,.2])e.screw(t*.568,n,.005);e.text(`ДВИГАТЕЛИ · ENGINES`,-.335,-.0065,.0072),e.group(.345,-.25,.22,.03),e.text(`ЯРК`,.272,-.25,.007),e.text(`КОНТР`,.34,-.25,.007),e.text(`МАСШТ`,.418,-.25,.007)}),v=.172,y=.24,b=(e,t,n=0)=>{let r=Math.sign(e),i=Math.abs(e)-v;return i<=0?[e,t,n]:[r*(v+i*Math.cos(y)-n*Math.sin(y)),t,i*Math.sin(y)+n*Math.cos(y)]},S=e=>.285-Math.max(0,Math.abs(e)-v)*.16;{let e=[-.58,-.172,v,.58],t=[],n=[],i=[];for(let r=0;r<3;r++){let a=e[r],c=e[r+1],l=-.251,u=-.039;for(let e of r===1?[[a,-.285,c,l],[a,l,-.15,u],[.15,l,c,u],[a,u,c,0]]:[[a,-.285,c,0]]){let r=t.length/3;for(let[r,i]of[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]||S(e[2])],[e[0],e[3]||S(e[0])]])t.push(...b(r,i)),n.push(r/o+.5,i/s+.5);i.push(r,r+1,r+2,r,r+2,r+3)}}let a=new di;a.setAttribute(`position`,new B(t,3)),a.setAttribute(`uv`,new B(n,2)),a.setIndex(i),a.computeVertexNormals();let c=new H(a,h);c.receiveShadow=!0,c.userData.set=1,r.add(c)}let T=g(512,512,(e,t,n)=>{e.clearRect(0,0,t,n);let r=e.createLinearGradient(80,0,330,512);r.addColorStop(0,`rgba(255,255,255,.34)`),r.addColorStop(.34,`rgba(255,255,255,.09)`),r.addColorStop(.36,`rgba(255,255,255,.01)`),r.addColorStop(1,`rgba(255,255,255,.05)`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<60;r++){e.strokeStyle=`rgba(255,255,255,${j()*.2})`,e.lineWidth=.6;let r=j()*t,i=j()*n;e.beginPath(),e.moveTo(r,i),e.lineTo(r+(j()-.5)*90,i+(j()-.5)*90),e.stroke()}k(e,t,n,8,.12,`255,250,240`,90)}),E=this.coverM=new ar({map:T,alphaMap:null,transparent:!0,opacity:.06,roughness:.08,metalness:.2,depthWrite:!1}),ee=new ar({color:`#f4eed8`,emissive:`#ffd2a0`,emissiveIntensity:.3,roughness:.5});this.nm=ee;let M=e=>{let t=new tt([wv(-e*.035,-e*.2),wv(e*.035,-e*.2),wv(e*.042,e*.5),wv(e*.012,e*.82),wv(-e*.012,e*.82),wv(-e*.042,e*.5)]);return new nt(t,{depth:.0012,bevelEnabled:!1})},ne={spd:{max:24e3,maj:6},mach:{max:24,maj:6,arcs:[[2.7,3.5,`#c9a227`],[5.3,6.4,`#c9a227`],[7.8,9,`#c9a227`],[20.6,24,`#c22d1c`]]},alt:{max:80,maj:8,arcs:[[33,37,`#3f9a58`],[64,71,`#3f9a58`]]}};for(let[e,i,a,o,s]of c){let c=oy(s),l=new H(new nr(o,48),new ar({map:c,emissiveMap:c,emissive:`#ffb884`,emissiveIntensity:0,roughness:.6}));l.receiveShadow=!0,n(l,i,a,.0015,r),this.faces.push(l.material),ne[e]&&(this.dials??=[]).push([e,l.material,c,s.max,oy({...s,...ne[e]}),ne[e].max]);let u=new H(sy(o),t.gm);u.rotation.x=Math.PI/2,u.castShadow=u.receiveShadow=!0,n(u,i,a,.001,r);let d=new z;n(d,i,a,.0045,r);let f=new H(M(o),ee);f.castShadow=!0,d.add(f);let p=A(o*.1,o*.12,.004,t.blk,0,0,.002,d,20);if(p.rotation.x=Math.PI/2,n(new H(new nr(o*.99,48),E),i,a,.0095,r).renderOrder=5,this.needles[e]={n:d,max:s.max,v:0},s.bug){let t=n(new z,i,a,.0062,r),s=new H(new Ee(new tt([wv(0,o*.8),wv(o*.1,+o),wv(-o*.1,+o)])),x(1.6,.62,.06));t.add(s),this.needles[e].bug=t}}let re=g(2048,1024,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n/2);r.addColorStop(0,`#3e5f74`),r.addColorStop(1,`#8fb0bd`),e.fillStyle=r,e.fillRect(0,0,t,n/2);let i=e.createLinearGradient(0,n/2,0,n);i.addColorStop(0,`#5a432c`),i.addColorStop(1,`#241a10`),e.fillStyle=i,e.fillRect(0,n/2,t,n/2),e.fillStyle=Ev,e.fillRect(0,n/2-3,t,6),e.font=`600 34px Oswald`,e.textAlign=`center`;for(let r=-80;r<=80;r+=5)for(let i=0;i<6;i++)if(r){let a=n/2-r/180*n,o=(i+.5)*t/6,s=r%10?24:62;e.fillRect(o-s,a-1.5,s*2,3),r%10==0&&(e.fillText(Math.abs(r),o-96,a+12),e.fillText(Math.abs(r),o+96,a+12))}}),ie=n(new z,0,.0329,0,r);ie.scale.setScalar(.86);let ae=n(new z,0,.092,-.052,ie);this.ball=new H(new _r(.088,64,40),new ar({map:re,emissiveMap:re,emissive:`#ffb884`,emissiveIntensity:0,roughness:.55})),ae.add(this.ball),this.faces.push(this.ball.material);{let e=new tt().absarc(0,0,.106,0,Math.PI*2),r=new Ei().absarc(0,0,.078,0,Math.PI*2,!0);e.holes.push(r);let i=new H(new nt(e,{depth:.01,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:3,curveSegments:48}),t.gm);i.castShadow=!0,n(i,0,.092,.001,ie);let a=g(512,512,e=>{e.clearRect(0,0,512,512),e.translate(256,256);for(let t=-60;t<=60;t+=10)e.save(),e.rotate(t/57.3),e.fillStyle=Ev,e.fillRect(-2,-250,t%30?3:6,t%30?16:26),e.restore();e.font=`500 24px Oswald`,e.fillStyle=Ev,e.textAlign=`center`,e.fillText(`АГД-1`,0,206)}),o=new H(new wt(.214,.214),new ar({map:a,transparent:!0,emissiveMap:a,emissive:`#ffb884`,emissiveIntensity:0,depthWrite:!1}));this.faces.push(o.material),n(o,0,.092,.0148,ie);let s=x(1.5,.62,.08);for(let e of[-1,1])O(.034,.0035,.002,s,e*.037,.092,.012,ie),O(.0035,.012,.002,s,e*.0205,.087,.012,ie);O(.005,.005,.002,s,0,.092,.012,ie),n(new H(new nr(.079,48),E),0,.092,.013,ie).renderOrder=5}let oe=(e,t,n=.005)=>{let r=new wt(e,t,28,20),i=r.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r)/e*2,o=i.getY(r)/t*2;i.setZ(r,n*Math.max(0,1-a*a)*Math.max(0,1-o*o)**.8)}return r.computeVertexNormals(),r},se=this.crtT={value:0},ce=(e,t)=>{let n=new Sn({map:e,color:new V(1.3,1.3,1.3)});return n.onBeforeCompile=e=>{e.uniforms.uT=se,e.fragmentShader=`uniform float uT;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        vec2 c=vMapUv-.5, u=.5+c*(1.015+.14*c.yx*c.yx); vec3 q=vec3(texture2D(map,u+vec2(.0007,0.)).r,texture2D(map,u).g,texture2D(map,u-vec2(.0007,0.)).b);
        float n=${t.toFixed(1)}, ln=.5+.5*cos(u.y*n*6.2832), near=1.-smoothstep(.22,.55,fwidth(u.y)*n); q*=mix(.86,.42+.95*ln,near); q+=texture2D(map,u,2.6).rgb*.55+texture2D(map,u,4.6).rgb*.75;
        q*=.965+.035*sin(uT*61.)+.10*smoothstep(.12,0.,abs(fract(u.y+uT*.13)-.5)); q+=vec3(.0035,.013,.0085)*(1.-1.6*dot(c,c)); q*=1.-1.15*dot(c,c); vec2 a=abs(u-.5)*2.; q*=1.-smoothstep(.955,1.,pow(pow(a.x,12.)+pow(a.y,12.),1./12.));
        q+=vec3(.010,.014,.016)*smoothstep(.10,.0,abs(c.x*.8+c.y-.33))*smoothstep(-.1,.3,c.y); diffuseColor.rgb*=q;`)},n.customProgramCacheKey=()=>`crt`+t,n},le=(e,i,a,o,s=r)=>{let c=new tt,l=a/2+.021,u=o/2+.021,d=.012;c.moveTo(-l+d,-u),c.lineTo(l-d,-u),c.quadraticCurveTo(l,-u,l,-u+d),c.lineTo(l,u-d),c.quadraticCurveTo(l,u,l-d,u),c.lineTo(-l+d,u),c.quadraticCurveTo(-l,u,-l,u-d),c.lineTo(-l,-u+d),c.quadraticCurveTo(-l,-u,-l+d,-u);let f=new Ei,p=a/2,m=o/2,h=.014;f.moveTo(-p+h,-m),f.quadraticCurveTo(-p,-m,-p,-m+h),f.lineTo(-p,m-h),f.quadraticCurveTo(-p,m,-p+h,m),f.lineTo(p-h,m),f.quadraticCurveTo(p,m,p,m-h),f.lineTo(p,-m+h),f.quadraticCurveTo(p,-m,p-h,-m),f.closePath(),c.holes.push(f);let g=new H(new nt(c,{depth:.018,bevelEnabled:!0,bevelSize:.003,bevelThickness:.004,bevelSegments:3}),t.blk);g.castShadow=g.receiveShadow=!0,n(g,e,i,0,s);for(let n of[-1,1])for(let r of[-1,1]){let a=A(.0038,.0038,.003,t.st,e+n*(l-.008),i+r*(u-.008),.0225,s,12);a.rotation.x=Math.PI/2}n(new H(new wt(a,o),E),e,i,.014,s).renderOrder=6};this.tvRT=new ei(640,440,{type:tn,depthTexture:new vr(640,440,ct)}),this.tv=new Et({uniforms:{t:{value:this.tvRT.texture},uT:{value:0},uP:{value:0},uE:{value:4},uLo:{value:0},uHi:{value:1},uRaw:{value:0},ov:{value:null},uL:{value:1},uA:{value:0}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D t; uniform sampler2D ov; uniform float uT,uP,uE,uLo,uHi,uRaw,uL,uA; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5); }
      // the camera's tube: a white phosphor on a fine studio monitor, 400 lines, a little of the ground's colour, a glass that bulges. The picture is sharpened before the marks are laid over it; both glow a little
      const float LN=400.; float lum(vec2 u){ return dot(texture2D(t,u).rgb,vec3(.42,.46,.12)); }
      // the set finds its own exposure: the middle of the picture is brought to mid grey and what lies round it is spread out. Not for infrared or radar, where black means something (uA)
      float tone(float a){ float m=dot(textureLod(t,vec2(.5),10.).rgb,vec3(.42,.46,.12)), k=uA*smoothstep(.04,.14,m); a=max(0.,mix(a,mix(m,.40,.8)+(a-m)*1.55,k)); return mix(min(1.1,a*1.4),mix(a,smoothstep(.04,.96,a),.7)*.95,uA); }
      float one(vec2 u){ vec4 o=texture2D(ov,u); float a=lum(u); a=tone(a); return mix(a/(1.+.12*a*a),max(o.r,max(o.g,o.b))*uL*1.5,o.a); }
      float crisp(vec2 u){ vec4 o=texture2D(ov,u); vec2 e=vec2(1.1/1152.,1.1/800.); float a=lum(u), m=.25*(lum(u+vec2(e.x,0.))+lum(u-vec2(e.x,0.))+lum(u+vec2(0.,e.y))+lum(u-vec2(0.,e.y))); a=max(0.,a+clamp((a-m)*1.1,-.10,.10)); a=tone(a); return mix(a/(1.+.12*a*a),max(o.r,max(o.g,o.b))*uL*1.5,o.a); }
      vec3 hue(vec2 u){ vec4 o=texture2D(ov,u); vec3 q=texture2D(t,u).rgb; float l=dot(q,vec3(.42,.46,.12)); return (q-l)/max(.12,l)*(1.-o.a); }
      vec3 tube(vec2 p){ vec2 c=p-.5; c*=1.+dot(c,c)*.17; vec2 u=c+.5, z=abs(c)*2.; float edge=1.-smoothstep(.965,1.,pow(pow(z.x,9.)+pow(z.y,9.),1./9.)); if(edge<=0.) return vec3(.004)*uL;
        float l=crisp(u), g=0.; for(int i=0;i<14;i++){ float k=float(i),r=sqrt((k+.5)/14.)*.007; g+=max(0.,one(u+vec2(cos(k*2.4)*.7,sin(k*2.4))*r)-.60*uL); } l+=g/14.*.22;
        float w=fwidth(p.y)*LN; l*=1.-.16*(.5-.5*cos(u.y*LN*6.2832))*(1.-smoothstep(.25,.5,w))*(1.-min(.6,l*.4/uL)); // scan lines: faint, gone where the glass is too small to show them, and closed up by bright spots
        l*=.995+.005*sin(uT*41.); l+=(h(floor(u*vec2(576.,LN))+floor(uT*24.)*.37)-.5)*.010*uL; l*=1.-dot(c,c)*.55; l=max(l,0.)+.010*uL;
        vec3 hu=(hue(u)*2.+hue(u+vec2(.0016,0.))+hue(u-vec2(.0016,0.)))*.25; vec3 ph=max(vec3(0.),(vec3(.97,1.,1.02)+hu*.30)*l); ph+=vec3(.012,.013,.014)*uL*smoothstep(.13,.0,abs(c.x*.75+c.y-.36))*smoothstep(-.1,.3,c.y); return ph*edge; }
      void main(){ if(uRaw>.5){ gl_FragColor=vec4(tube(v)*uP,1.); return; } vec2 c=v-.5; c*=1.+dot(c,c)*.10; vec2 u=c+.5; vec3 q=texture2D(t,u).rgb*uE; float l=dot(q,vec3(.62,.36,.02)); l=pow(l/(l+.55),.62)*1.12; l=mix(l,smoothstep(uLo,uHi,l),.8); l*=1.-.05*(1.-sin(u.y*330.*3.1416))*(1.-smoothstep(.25,.6,fwidth(u.y)*330.)); l*=1.-dot(c,c)*.7;
        float m=0.; vec2 a=abs(c); m+=step(a.y,.0016)*step(.05,a.x)*step(a.x,.16); m+=step(a.x,.0012)*step(.06,a.y)*step(a.y,.14); for(int i=1;i<4;i++) m+=step(abs(a.x-float(i)*.12),.001)*step(a.y,.02); vec3 col=vec3(.90,.95,.98)*max(l,0.)*.78+vec3(.95,1.,1.)*clamp(m,0.,1.)*.55; float e=1.-smoothstep(.955,1.,pow(pow(a.x*2.,12.)+pow(a.y*2.,12.),1./12.)); col+=vec3(.010,.014,.016)*smoothstep(.10,.0,abs(c.x*.8+c.y-.33))*smoothstep(-.1,.3,c.y); gl_FragColor=vec4(col*e*uP+vec3(.004,.008,.007),1.); }`}),this.tvM=n(new H(oe(.294,.204),this.tv),0,-.145,.004,a),this.pc=document.createElement(`canvas`),this.pc.width=1152,this.pc.height=800,this.pt=new yr(this.pc),this.pt.colorSpace=Ct,this.pt.anisotropy=16,this.pgM=n(new H(oe(.294,.204),ce(this.pt,200)),0,-.145,.004,a),this.pgM.visible=!1,le(0,-.145,.292,.202,a),this.cc=document.createElement(`canvas`),this.cc.width=1280,this.cc.height=1e3,this.cg=this.cc.getContext(`2d`),this.ct=new yr(this.cc),this.ct.colorSpace=Ct,this.ct.anisotropy=16,n(new H(oe(.194,.158),ce(this.ct,150)),.345,-.121,.011,r),le(.345,-.121,.192,.156),this.swAt=[.196,-.15],this.sc=document.createElement(`canvas`),this.sc.width=2048,this.sc.height=600,this.sg=this.sc.getContext(`2d`),this.st=new yr(this.sc),this.st.colorSpace=Ct,this.st.anisotropy=16,n(new H(oe(.334,.098,.004),ce(this.st,96)),-.374,-.196,.011,r),le(-.374,-.196,.332,.096);let P=(e,n,r,i=.01,a=0,o=0)=>{let s=new z,c=new H(new it([[i*1.25,0],[i*1.25,.003],[i,.004],[i*.94,.016],[i*.8,.0185],[0,.0185]].map(e=>wv(...e)),48),t.blk);c.rotation.x=Math.PI/2,c.castShadow=!0,s.add(c);for(let e=0;e<12;e++){let n=e/12*6.283;O(.0012,.0012,.013,t.gm,Math.cos(n)*i*.98,Math.sin(n)*i*.98,.01,s)}return O(.0014,i*.8,.001,ee,0,i*.45,.0188,s),s.position.set(n,r,a),s.rotation.z=o,e.add(s),s};for(let[e,t]of[[.297,.6],[.373,-1],[.446,1.4]])P(r,e-.001,-.25,.008,0,t);this.ctl={},this.hits=[];let F=new z;F.position.set(0,-.334,.048),F.rotation.x=-.32,r.add(F);let ue=[[`start`,`ПУСК`,`START`],[`brake`,`ТОРМОЗ`,`BRAKE`],[`chute`,`ПАРАШЮТ`,`CHUTE`],[`gear`,`ШАССИ`,`GEAR`],[`cycle`,`КОНТУР`,`ENGINE`],[`ap`,`АВТОПИЛОТ`,`AUTOPILOT`],[`prof`,`ТОПЛИВО`,`FUEL`],[`chart`,`КАРТА`,`CHART`],[`cam`,`ФОТО`,`CAMERA`],[`clock`,`ЧАСЫ`,`CLOCK`]],de=e=>-.2655+e*.059,fe=(e,i,a,o,s,c,l,u)=>{let d=new H(new gn(...a));d.position.set(o,s,c),d.visible=!1,d.userData.id=e,i.add(d),this.hits.push(d),(this.at??={})[e]??=[i,o,s,{brake:.034,chute:.036,gear:.044,prof:.034,start:.02,cycle:.022,ap:.017,chart:.017,cam:.017}[e]??(i===r||i===this.J?.032:.024)];let f=new Sn({color:0}),p=this.ctl[e]??={lamp:f,v:0};if(l!==void 0){let e=A(.0062,.0072,.005,t.gm,l,u,.002,i,18);e.rotation.x=Math.PI/2,n(new H(new nr(.0048,18),f),l,u,.0052,i)}return p};n(ay(.6,.118,.012,ny(.6,.118,e=>{ue.forEach(([,t,n],r)=>{e.text(t,de(r),te.on?-.041:-.036,.0085),e.text(n,de(r),-.047,.0072,`#cfd8d2`),e.ao(de(r),.004,.018,.5),r&&e.seam(de(r)-.0295,0,4e-4,.1),ue[r][0]===`prof`&&(e.text(`68 КМ`,de(r)-.004,.036,.0078),e.text(`35 КМ`,de(r)-.004,-.0262,.0078))});for(let t of[-1,1])for(let n of[-1,1])e.screw(t*.292,n*.05,.0036)}),t.side),0,0,-.006,F),ue.forEach(([e],r)=>{if(e===`clock`){let e=n(new z,de(r),.004,0,F),i=g(256,256,e=>{e.fillStyle=`#0b0c0c`,e.fillRect(0,0,256,256),e.translate(128,128),e.fillStyle=e.strokeStyle=Ev;for(let t=0;t<60;t++)e.save(),e.rotate(t*Math.PI/30),e.fillRect(t%5?-1.2:-3,-118,t%5?2.4:6,t%5?9:17),e.restore();e.font=`600 34px Oswald`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t of[12,2,4,6,8,10])e.fillText(t,Math.sin(t*Math.PI/6)*80,-Math.cos(t*Math.PI/6)*80);e.font=`400 13px "PT Mono"`,e.fillText(`АЧС-1`,0,36)}),a=new H(new xt(.0245,.0026,14,56),t.gm);a.position.z=.006,e.add(a),A(.0265,.0275,.006,t.blk,0,0,.003,e,48).rotation.x=1.57,n(new H(new nr(.0235,48),new ar({map:i,roughness:.6,emissive:`#ffffff`,emissiveMap:i,emissiveIntensity:.1})),0,0,.0064,e);let o=new ar({color:`#efe8d2`,roughness:.5,emissive:`#efe8d2`,emissiveIntensity:.12});this.clock=[[.0022,.0125,.007],[.0015,.0185,.0076],[6e-4,.02,.0082]].map(([t,r,i])=>{let a=n(new z,0,0,i,e);return O(t,r,4e-4,o,0,r/2-.002,0,a),a}),A(.0016,.0016,.003,t.st,0,0,.008,e,14).rotation.x=1.57,A(.0032,.0036,.006,t.st,-.021,-.021,.004,e,18).rotation.x=1.57;return}let i=fe(e,F,[.056,.105,.05],de(r),0,.02,de(r)+.021,.044),a=i.g=n(new z,de(r),.004,0,F),o=(e,r=.034)=>{O(r+.008,r+.008,.006,t.blk,0,0,.003,a),i.k=n(new z,0,0,.008,a),O(r,r,.012,e,0,0,0,i.k)};if(e===`start`)A(.021,.023,.007,t.yel,0,0,.0035,a,28).rotation.x=1.57,i.k=n(new z,0,0,.011,a),A(.0145,.0155,.014,t.red,0,0,0,i.k,28).rotation.x=1.57;else if(e===`brake`){O(.012,.05,.006,t.rub,0,0,.003,a),i.k=n(new z,0,0,0,a),A(.0045,.0045,.03,t.st,0,0,.015,i.k,12).rotation.x=1.57;let e=A(.0068,.0068,.044,t.yel,0,0,.032,i.k,16);e.rotation.z=1.57}else if(e===`chute`){A(.017,.019,.006,t.blk,0,0,.003,a,26).rotation.x=1.57;for(let e=0;e<10;e++){let n=e/10*6.283,r=O(.0055,.0042,.0015,e%2?t.yel:t.blk,Math.cos(n)*.0145,Math.sin(n)*.0145,.0066,a);r.rotation.z=n+1.57}i.k=n(new z,0,0,0,a),A(.0036,.0036,.05,t.st,0,0,.008,i.k,12).rotation.x=1.57;let e=A(.0074,.0074,.04,t.red,0,0,.034,i.k,18);e.rotation.z=1.57;for(let e of[-1,1])A(.0086,.0086,.004,t.blk,e*.019,0,.034,i.k,18).rotation.z=1.57}else if(e===`gear`){O(.014,.062,.006,t.rub,0,0,.003,a),i.k=n(new z,0,0,0,a),D([0,0,0],[0,0,.036],.004,t.st,i.k,12);let e=A(.0135,.0135,.01,t.rub,0,0,.042,i.k,24);e.rotation.z=1.57,A(.006,.006,.011,t.st,0,0,.042,i.k,16).rotation.z=1.57}else if(e===`prof`){O(.026,.04,.004,t.gm,0,0,.002,a),O(.008,.03,.005,t.rub,0,0,.0025,a);for(let e of[-1,1])for(let n of[-1,1])A(.0018,.0018,.002,t.st,e*.0105,n*.0165,.0048,a,10).rotation.x=1.57;i.k=n(new z,0,0,.001,a),A(.003,.0026,.03,t.st,0,0,.017,i.k,16).rotation.x=1.57,A(.0056,.0056,.007,t.gm,0,0,.012,i.k,20).rotation.x=1.57,A(.0052,.004,.012,t.yel,0,0,.034,i.k,20).rotation.x=1.57}else if(e===`cycle`)A(.022,.024,.008,t.gm,0,0,.004,a,30).rotation.x=1.57,i.k=n(new z,0,0,.012,a),O(.011,.044,.014,t.red,0,.004,0,i.k),O(.0018,.016,.001,ee,0,.016,.0075,i.k);else{i.face=new ar({color:`#3a3f3e`,roughness:.5,emissive:`#5dff9a`,emissiveIntensity:0}),o(i.face);let t=g(96,96,t=>{t.clearRect(0,0,96,96),t.strokeStyle=t.fillStyle=Ev,t.lineWidth=6,t.beginPath(),e===`ap`?(t.moveTo(48,16),t.lineTo(48,80),t.moveTo(14,52),t.lineTo(82,52),t.moveTo(34,76),t.lineTo(62,76)):e===`chart`?(t.moveTo(16,74),t.lineTo(38,40),t.lineTo(58,56),t.lineTo(80,20)):(t.rect(14,28,68,46),t.moveTo(62,51),t.arc(48,51,14,0,7)),t.stroke()});n(new H(new wt(.026,.026),new Sn({map:t,transparent:!0,color:`#b8b4a4`})),0,0,.0064,i.k)}});{this.caps={};let e=(e,t,n,r,i)=>g(Math.round(e*9e3),Math.round(t*9e3),(e,t,a)=>{te.met=!0,e.clearRect(0,0,t,a),e.fillStyle=`#fff`,e.font=`600 ${i*9e3}px Oswald`,e.textAlign=`center`,e.textBaseline=`middle`,te.paint--,e.fillText(te.on?r:n,t/2,a*.54,t*.94),te.paint++}),r=(t,r,i,o,s,c,l,u,d)=>{let f=n(new z,r,i,.0255,a);O(o,s,.009,c,0,0,0,f);let p=new Sn({map:e(o,s,l,u,d),transparent:!0,depthWrite:!1});n(new H(new wt(o,s),p),0,0,.0048,f),fe(t,a,[o+.004,s+.005,.02],r,i,.03),this.caps[t]={G:f,m:p}},i=(t,r,i,o)=>{let s=new Sn({map:e(.019,.009,i,o,.0066),transparent:!0,depthWrite:!1});n(new H(new wt(.019,.009),s),t,r,.0225,a),(this.capT??=[]).push(s)};mf.map((e,t)=>e.k.map(e=>`${t+1} ${e}`)).forEach(([e,n],i)=>r(`t`+i,-.112+i*.056,-.2575,.05,.0135,t.gm,e,n,.0088)),[[`CAMERA`,`КАМЕРА`],[`SYSTEMS`,`СИСТЕМЫ`],[`MAP`,`КАРТА`]].forEach(([e,n],i)=>r(`p`+i,-.064+i*.064,-.0325,.056,.0135,t.gm,e,n,.0088)),r(`zin`,.154,-.076,.017,.019,t.gm,`+`,`+`,.017),i(.154,-.0915,`ZOOM`,`КРАТН`),r(`zout`,.154,-.107,.017,.019,t.gm,`−`,`−`,.017),r(`shoot`,.154,-.15,.019,.036,t.red,`SHOOT`,`СПУСК`,.0066),r(`ve`,-.154,-.107,.017,.019,t.gm,`▲`,`▲`,.011),i(-.154,-.1225,`FILM`,`ПЛЁН`),r(`vq`,-.154,-.138,.017,.019,t.gm,`▼`,`▼`,.011),i(.154,-.186,`AIM`,`ВИЗИР`);let o=this.aim=n(new z,.154,-.204,.022,a);A(.0098,.0102,.003,t.blk,.154,-.204,.0225,a,28).rotation.x=Math.PI/2;for(let e=0;e<4;e++){let n=.0078-e*.0013,r=new H(new xt(n,.0011,12,56),t.rub);r.position.z=.002+e*.0014,o.add(r)}A(.0022,.0026,.013,t.st,0,0,.009,o,12).rotation.x=Math.PI/2,A(.0062,.0052,.0042,t.rub,0,0,.0165,o,24).rotation.x=Math.PI/2;for(let e=0;e<12;e++){let n=e/12*6.2832;O(.0011,.0011,.0044,t.blk,Math.cos(n)*.006,Math.sin(n)*.006,.0165,o)}fe(`aim`,a,[.022,.022,.03],.154,-.204,.034)}{let e=g(256,8,(e,t,n)=>{e.fillStyle=`#8f8b7e`,e.fillRect(0,0,t,n);for(let r=0;r<16;r++){let i=(r+.5)/16*t;e.fillStyle=`rgba(25,24,20,.75)`,e.fillRect(i+6,0,3,n),e.fillStyle=`rgba(255,250,230,.22)`,e.fillRect(i-3,0,4,n)}e.fillStyle=`#a5301f`,e.fillRect(0,0,14,n)}),n=new di,i=[],o=[];for(let e=0;e<=96;e++)i.push(0,e,1,e),e<96&&o.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);n.setAttribute(`position`,new ni(new Float32Array(582),3)),n.setAttribute(`uv`,new B(i,2)),n.setIndex(o);let s=this.ribbon=new H(n,new ar({map:e,roughness:.55,metalness:.1,side:2}));s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,s.userData.n=96,r.add(s),this.wellPlug=new z,O(.05,.022,.02,t.blk,.05,-.18,-.17,this.wellPlug);for(let e of[-1,1])O(.008,.03,.012,t.st,.05+e*.029,-.18,-.166,this.wellPlug);O(.04,.012,.16,t.dst,.05,-.197,-.25,this.wellPlug),r.add(this.wellPlug),O(.05,.022,.018,t.blk,.05,-.11,-.036,a);for(let e of[-1,1])O(.008,.028,.012,t.st,.05+e*.028,-.11,-.04,a)}yield;{let e=this.well=new z;r.add(e),this.railD=[.454,.891],this.bay(e,t);let n=this.railD=[.454,.891],i=-Math.atan2(n[0],n[1]),o=(e,t)=>{let n=new z;return r.add(n),n.rotation.x=i,t(n,e),n},s=(e,n,r,i)=>{A(.0048,.0048,.004,t.st,e,n,r,i,6).rotation.z=Math.PI/2},c=o(.46,(e,n)=>{O(.17,.016,.022,t.dst,0,0,-.44,e),A(.017,.017,.034,t.brass,-.04,0,-.44,e,6).rotation.x=Math.PI/2;for(let r of[-1,1]){O(.044,.058,n,t.gm,r*.098,0,-n/2,e),O(.0475,.01,n*.96,t.blk,r*.098,0,-n/2,e),O(.054,.068,.03,t.dst,r*.098,0,-.012,e);for(let t of[-1,1])s(r*.126,t*.024,-.015,e)}}),l=o(.46,(e,n)=>{for(let r of[-1,1]){O(.028,.042,n,t.alu,r*.098,0,-n/2,e),O(.031,.008,n*.94,t.blk,r*.098,0,-n/2,e),O(.04,.054,.046,t.gm,r*.098,0,-.022,e);for(let t of[-1,1])s(r*.119,t*.017,-.022,e)}O(.17,.02,.03,t.gm,0,-.01,-.03,e),A(.026,.026,.13,t.gm,0,0,.012,e,32).rotation.z=Math.PI/2;for(let n of[-1,1])A(.034,.034,.03,t.dst,n*.098,0,.012,e,32).rotation.z=Math.PI/2,A(.015,.015,.036,t.st,n*.098,0,.012,e,6).rotation.z=Math.PI/2});for(let e of[-1,1])O(.026,.08,.02,t.gm,e*.052,-.09,-.03,a).userData.lug=1;this.links=[c,l]}this.lamps={},d.forEach(([e,i,a,o],s)=>{let c=g(360,108,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,10,t/2,n/2,t*.55);r.addColorStop(0,`#fff`),r.addColorStop(1,`#8a8a8a`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#000`,e.font=`600 46px Oswald`,e.textAlign=`center`,e.fillText(i,t/2,te.on?71:50),e.font=`500 34px Oswald`,e.fillText(a,t/2,92)}),d=new Sn({map:c,color:0}),f=l[s],p=Math.abs(f)>v?-Math.sign(f)*Math.atan(.11):0;O(.108,.036,.008,t.blk,f,u(f),.003,r).rotation.z=p,n(new H(new wt(.102,.03),d),f,u(f),.0076,r).rotation.z=p,this.lamps[e]={m:d,red:o}});{let[e,i]=this.swAt,a=fe(`satp`,r,[.05,.104,.05],e,i,.018,e+.014,i);n(ay(.044,.098,.006,ny(.044,.098,e=>{e.text(`РАДАР`,0,.036,.0078),e.text(`СПУТНИК`,0,te.on?-.036:-.03,.0078),te.on||(e.text(`RADAR`,0,.027,.0066,`#cfd8d2`),e.text(`SATCOM`,0,-.039,.0066,`#cfd8d2`)),e.ao(0,0,.01,.5)}),t.side),e,i,.001,r);let o=a.k=new z;o.position.set(e,i,.006),r.add(o),A(.0078,.0088,.005,t.st,e,i,.0062,r,6).rotation.x=Math.PI/2,A(.0026,.0034,.022,t.st,0,0,.012,o,14).rotation.x=Math.PI/2;let s=new H(new _r(.005,32,20),t.st);s.position.z=.024,o.add(s)}{let e=[-1,1].map(e=>new en().setFromAxisAngle(new I(0,1,0),-e*y));for(let t of r.children){if(t===F||t.userData.set||Math.abs(t.position.x)<=v)continue;let n=+(t.position.x>0);t.position.set(...b(t.position.x,t.position.y,t.position.z)),t.quaternion.premultiply(e[n])}}{let e=[[-.58,-.19],[-.58,0],[-.58,S(.58)],[-.375,S(.375)],[-.172,S(0)],[0,S(0)],[v,S(0)],[.375,S(.375)],[.58,S(.58)],[.58,0],[.58,-.19]],n=[.02,.07,.135,.165,.19,.196,.19,.165,.135,.07,.02],i=e.map(([e,t])=>b(e,t)),a=e.map(([,e],t)=>t>1&&t<9?.004:0),o=e.map(([e])=>Math.abs(e)>.5?Math.sign(e)*.02:0),s=i.map(([e,t,r],i)=>[e+o[i],t+a[i],r+n[i]]),c=s.map(([e,t,n],r)=>[e+o[r]*1.2,t+(a[r]?.026:0),n]),l=i.map(([e,t,n],r)=>[e+o[r]*2.2,t+(a[r]?.026:0),n-.1]),u=(e,t,n)=>{let i=[],a=[],o=[];e.forEach((n,r)=>{if(i.push(...n,...t[r]),a.push(r/10*3,0,r/10*3,.5),r<e.length-1){let e=r*2;o.push(e,e+1,e+2,e+1,e+3,e+2)}});let s=new di;s.setAttribute(`position`,new B(i,3)),s.setAttribute(`uv`,new B(a,2)),s.setIndex(o),(s=s.toNonIndexed()).computeVertexNormals();let c=new H(s,n);return c.castShadow=c.receiveShadow=!0,r.add(c),c},d=w(`#1c1f20`,.92,.05,{side:2}),f=t.leather.clone();f.side=2,u(i,s,d),u(c,l,f);let p=s.map((e,t)=>new I(...e).lerp(new I(...c[t]),.5));new St;for(let e=0;e<p.length-1;e++){let n=new H(new hi(.0165,p[e].distanceTo(p[e+1]),8,18),t.leather);n.position.copy(p[e]).lerp(p[e+1],.5),n.quaternion.setFromUnitVectors(new I(0,1,0),p[e+1].clone().sub(p[e]).normalize()),n.castShadow=n.receiveShadow=!0,r.add(n)}for(let e of[2,4,6,8])D(i[e],s[e],.0045,t.gm,r,8);for(let e=1;e<p.length-2;e++){let n=p[e],i=p[e+1],a=Math.round(n.distanceTo(i)/.014);for(let e=0;e<a;e++){let o=O(.008,.0014,.0014,t.dst,0,0,0,r);o.position.copy(n).lerp(i,(e+.5)/a),o.position.z+=.0145,o.position.y+=.008,o.quaternion.setFromUnitVectors(new I(1,0,0),i.clone().sub(n).normalize()),o.castShadow=!1}}}let pe=ny(1,.5,()=>{},`#4499a7`,1200),me=this.glass=new ar({transparent:!0,depthWrite:!1,roughness:.1,metalness:.3,opacity:.22,side:2,map:g(1024,512,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle=`rgba(190,200,190,.10)`,e.fillRect(0,0,t,n),k(e,t,n,22,.2,`210,200,180`,180);for(let r=0;r<260;r++){e.strokeStyle=`rgba(255,255,255,${j()*.35})`,e.lineWidth=.5;let r=j()*t,i=j()*n,a=j()*60;e.beginPath(),e.moveTo(r,i),e.lineTo(r+a,i+(j()-.5)*20),e.stroke()}_(e,t,n,900,.5,`255,250,235`,`255,250,235`,2.4)})}),he=this.roof=new z;he.scale.z=.835,he.position.z=.1155,e.add(he);let ge=pe.clone();ge.side=2,ey.push(ge),this.win=new la(t,ge,me),this.shut=this.win.shut;{let e=new H(new hi(.03,.86,12,40),t.leather);e.rotation.z=Math.PI/2,e.scale.set(1,1,.8),e.castShadow=e.receiveShadow=!0,n(e,0,.212,-.806,he),O(.92,.1,.02,t.eq,0,.235,-.822,he)}this.hang=[];for(let r of[-1,1]){for(let i of[.205,.275]){let a=r*i;O(.044,.012,.062,t.gm,a,.311,-.15,he);for(let e of[-1,1])O(.004,.046,.04,t.gm,a+e*.017,.286,-.15,he);let o=n(new z,a,.28,-.01,e),s=A(.0021,.0021,1,t.st,a,.2,-.01,e,8),c=n(new z,a,.2,-.01,e);A(.017,.017,.022,t.dst,0,0,0,o,28).rotation.z=Math.PI/2;for(let e of[-1,1])A(.022,.022,.003,t.st,e*.0125,0,0,o,28).rotation.z=Math.PI/2;for(let e=0;e<5;e++){let n=e*1.2566;O(.034,.005,.005,t.blk,0,Math.cos(n)*.014,Math.sin(n)*.014,o)}A(.0052,.0052,.034,t.st,0,.034,0,c,12),A(.0068,.0068,.01,t.red,0,.05,0,c,6);{let e=new H(new xt(.0085,.0024,12,56),t.st);e.position.y=.009,e.castShadow=!0,c.add(e)}this.hang.push({q:r,reel:o,line:s,hook:c,at:new I(a,.258,-.01)})}O(.022,.03,.02,t.gm,r*.176,-.05,-.018,a),A(.0046,.0046,.022,t.st,r*.192,-.05,-.018,a,12).rotation.z=Math.PI/2}{let e=new z;n(e,-.29,.15,-.735,he);let r=new H(new _r(.03,32,20),new En({color:`#2a2d2a`,transparent:!0,opacity:.25,roughness:.05,clearcoat:1}));e.add(r);let i=g(1024,96,(e,t,n)=>{e.fillStyle=`#0c0d0d`,e.fillRect(0,0,t,n),e.fillStyle=Ev,e.font=`600 46px Oswald`,e.textAlign=`center`;for(let n=0;n<36;n++){let r=t-n/36*t;e.fillRect(r-1.5,0,3,n%3?22:34),n%3==0&&e.fillText([`С`,`3`,`6`,`В`,`12`,`15`,`Ю`,`21`,`24`,`З`,`30`,`33`][n/3],r,82)}});this.card=new H(new Ce(.024,.024,.018,40,1,!0),new ar({map:i,emissiveMap:i,emissive:`#ffb884`,emissiveIntensity:0})),this.faces.push(this.card.material),e.add(this.card),A(.031,.031,.01,t.blk,0,.024,0,e,28),A(.031,.028,.01,t.blk,0,-.024,0,e,28),O(.0012,.022,.001,x(1.4,.5,.1),0,0,.0305,e),O(.02,.05,.03,t.blk,0,.045,-.025,e)}let _e=new z;_e.position.set(0,.268,-.53),_e.rotation.x=1.33,he.add(_e);let ve=.84,ye=.54,be=[[-.2,`ТОПЛИВО И ВОДОРОД`,[`КЛАПАН 1`,`КЛАПАН 2`,`НАСОС`,`ПРОДУВ`,`КЕРОСИН`,`СЛИВ`,`ДАВЛ.`]],[-.09,`ЭЛЕКТРОПИТАНИЕ`,[`АККУМ.`,`ГЕН. 1`,`ГЕН. 2`,`ПРЕОБР.`,`СЕТЬ`,`РЕЗЕРВ`,`ФАРА`]],[.02,`АЗС`,null],[.12,``,null],[.215,`КИСЛОРОД И СКАФАНДР`,[`ПОДАЧА`,`ВЕНТ.`,`ОБОГРЕВ`,`СТЕКЛО`,`СВЯЗЬ`,`СПУ`,`МАЯК`]]],xe=[[`bat`,1,0,`BATTERY`],[`gen`,1,1,`GENERATOR 1`],[`gen`,1,2,`GENERATOR 2`],[`inv`,1,3,`GYROS`],[`oxy`,4,0,`OXYGEN`],[`pump`,0,4,`FUEL PUMP`],[`chill`,0,0,`HYDROGEN`]],Se=(e,t)=>xe.find(n=>n[1]===e&&n[2]===t);yield;let L=ny(ve,ye,e=>{for(let[,t,n,r]of xe)e.text(r,-.345+n*.115,be[t][0]+.0275,.0098,`#f0e6c4`);for(let[t,n,r]of be)if(n&&e.group(0,t-.002,.7899999999999999,.082,n),r)r.forEach((n,r)=>{let i=-.345+r*.115;e.ao(i,t,.012,.6),e.text(n,i,t-.031,.0076),e.text(`ВКЛ`,i+.024,t+.014,.0055)});else for(let n=0;n<16;n++){let r=-.355+n*.0473;e.ao(r,t,.009,.6),e.text([`РЛС`,`АРК`,`САУ`,`ИНС`,`СОУ`,`ТВ`,`АФА`,`СРО`,`ДИСС`,`СВС`,`БЦВМ`,`РВ`,`КУРС`,`АГД`,`ПВД`,`АНО`][n],r,t-.024,.006)}for(let t of[-1,1])for(let n of[-1,0,1])e.screw(t*(ve/2-.01),n*(ye/2-.012),.0045)});n(ay(ve,ye,.012,L,t.side),0,0,-.006,_e).receiveShadow=!0,be.forEach(([e,,t],n)=>{if(t)t.forEach((t,r)=>Se(n,r)||f.push([_e,-.345+r*.115,e,j()<.75?1:-1,.0135,t===`СЛИВ`||t===`ПРОДУВ`]));else for(let t=0;t<16;t++)f.push([_e,-.355+t*.0473,e,j()<.85?1:-1,.0095])}),this.sw=[];{let e=new it([[0,0],[.0021,0],[.0024,.01],[.0036,.021],[.0038,.025],[.0026,.028],[0,.0285]].map(e=>wv(...e)),48);for(let[r,i,a]of xe){let o=-.345+a*.115,s=be[i][0];fe(r,_e,[.09,.08,.06],o,s,.015,o-.024,s+.012),A(.0062,.0068,.006,t.dst,o,s,.005,_e,6).rotation.x=Math.PI/2;let c=n(new z,o,s,.002,_e),l=new H(e,t.st);l.castShadow=!0,c.add(l);let u=A(.0044,.004,.008,t.red,0,.026,0,c,14);u.castShadow=!0,this.sw.push({id:r,k:c,v:0})}}let Te=new z,R=new z;Te.position.set(-.462,-.615,-.16),R.position.set(.462,-.615,-.16),Te.rotation.x=R.rotation.x=-Math.PI/2,e.add(Te,R);let et=.29,rt=1.02;yield;let at=ny(et,rt,e=>{e.aoBox(-.02,.33,.14,.3,.02),e.text(`РУД`,.1,.2,.012),e.text(`THRUST`,.1,.184,.008),[`МАКС`,`80`,`60`,`40`,`20`,`МАЛ`].forEach((t,n)=>e.text(t,.078,.46-n*.05,.0085)),e.group(0,-.04,.26,.1,`КОНТУР`),e.text(`ТРД`,-.09,-.078,.009),e.text(`ПВРД`,-.045,-.004,.009),e.text(`ГПВРД`,.035,-.004,.009),e.group(0,-.19,.26,.13,`ПОИСК СВЯЗИ`),e.aoBox(-.045,-.17,.13,.036,.006);for(let t=0;t<4;t++)e.ao(-.09+t*.06,-.225,.013);e.ao(.09,-.17,.015),e.group(0,-.345,.26,.12,`САУ`);for(let t=0;t<6;t++)e.aoBox(-.095+t*.038,-.345,.026,.026,.005);for(let t of[-1,1])for(let n of[.49,.1,-.11,-.27,-.42])e.screw(t*.132,n,.0042)}),st=ny(et,rt,e=>{e.group(0,.302,.26,.096,`АФА-217  УПРАВЛЕНИЕ`);for(let t=0;t<3;t++)e.ao(-.08+t*.08,.312,.02),e.text([`V/H`,`ФОКУС`,`НАКЛОН`][t],-.08+t*.08,.272,.009);e.group(0,.16,.26,.17,`БЦВМ`);for(let t=0;t<12;t++)e.aoBox(-.09+t%4*.04,.185-(t/4|0)*.038,.03,.029,.004);e.aoBox(.09,.165,.05,.09,.006),e.group(0,-.05,.26,.19,`ОТВЕТЧИК СРО-3`);for(let t=0;t<8;t++)e.ao(-.09+t%4*.06,-.02-(t>>2)*.065,.011);e.group(0,-.26,.26,.18,`КЛИМАТ`);for(let t=0;t<2;t++)e.ao(-.06+t*.12,-.26,.024),e.text([`ТЕПЛО`,`ОБДУВ`][t],-.06+t*.12,-.315,.009);for(let t of[-1,1])for(let n of[.49,.255,.06,-.155,-.42])e.screw(t*.132,n,.0042)});n(ay(et,rt,.05,at,t.side),0,0,-.025,Te).receiveShadow=!0,n(ay(et,rt,.05,st,t.side),0,0,-.025,R).receiveShadow=!0;{let e=this.quad=new z;n(e,-.02,.33,0,Te);for(let n of[-1,1])O(.018,.26,.026,t.gm,n*.07,0,-.01,e);O(.13,.29,.03,t.gm,0,0,.014,e);let r=(t,n,r,i)=>{let a=Math.acos(.055999999999999994/t),o=new tt;o.absarc(0,-.03,t,Math.PI/2-a,Math.PI/2+a),o.closePath();let s=Math.min(.0022,n*.2),c=new H(new nt(o,{depth:n-2*s,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelOffset:-s,bevelSegments:4,curveSegments:72}),r);c.geometry.translate(0,0,s-n/2),c.geometry.applyMatrix4(new ii().makeBasis(new I(0,1,0),new I(0,0,1),new I(1,0,0))),c.position.x=i,c.castShadow=c.receiveShadow=!0,e.add(c)};r(.102,.026,t.gm,-.049),r(.102,.026,t.gm,.049),r(.102,.04,t.gm,0);for(let e of[-.028,.028])r(.096,.02,t.rub,e);for(let e of[-.049,.049])r(.103,.004,t.brass,e);let i=e=>e.map(e=>wv(...e)),a=new it(i([[.008,0],[.008,.06],[.0074,.074],[.0056,.086],[.005,.1],[.005,.118],[.0056,.124],[.0092,.1275],[.01,.131],[.01,.135],[.0084,.1375],[0,.138]]),40),o=new it(i([[0,-.03],[.009,-.03],[.0128,-.0288],[.015,-.0262],[.016,-.0225],[.0162,-.018],[.0154,-.011],[.015,-.004],[.0153,.004],[.016,.011],[.0168,.018],[.0168,.0225],[.0158,.0262],[.0136,.0288],[.0098,.03],[0,.03]]),64);a.rotateX(Math.PI/2),o.rotateZ(-Math.PI/2),this.thr=[-1,1].map(n=>{let r=new z;r.position.set(n*.028,0,-.03),e.add(r);let i=new H(a,t.dst),s=new H(o,t.blk);s.position.z=.148,s.scale.x=n,i.castShadow=s.castShadow=i.receiveShadow=s.receiveShadow=!0,n<0&&(s.scale.x=1,s.rotation.z=Math.PI),r.add(i,s);for(let e=-3;e<=3;e++){let i=new H(new xt(.0151+Math.abs(e)*1e-4,9e-4,10,56),t.rub);i.rotation.y=Math.PI/2,i.position.set(n*e*.0036,0,.148),r.add(i)}{let e=new H(new xt(.0166,.001,12,56),t.alu);e.rotation.y=Math.PI/2,e.position.set(n*.0205,0,.148),r.add(e)}return n>0&&(A(.0078,.0078,.003,t.gm,.0305,0,.148,r,40).rotation.z=1.57,A(.0055,.0055,.006,t.red,.033,0,.148,r,40).rotation.z=1.57),r}),fe(`thr`,Te,[.18,.34,.28],-.02,.34,.09,.115,.49);{let t=this.hits.at(-1);e.add(t),t.position.set(0,.01,.09)}}this.modeL=new z,n(this.modeL,-.03,-.045,0,Te),A(.02,.023,.012,t.gm,0,0,.006,this.modeL,28).rotation.x=1.57,O(.011,.055,.016,t.red,0,.01,.02,this.modeL),O(.0016,.02,.001,ee,0,.026,.0285,this.modeL);{let e=g(420,110,(e,t,n)=>{e.fillStyle=`#100503`,e.fillRect(0,0,t,n),e.fillStyle=`#ff5a2a`,e.font=`400 84px "PT Mono"`,e.textAlign=`center`,e.fillText(`124.300`,t/2,82)});this.radio=new Sn({map:e,color:0}),O(.128,.036,.006,t.blk,-.045,-.17,.002,Te),n(new H(new wt(.12,.03),this.radio),-.045,-.17,.0056,Te);for(let e=0;e<4;e++)P(Te,-.09+e*.06,-.225,.01,0,e*1.3);P(Te,.09,-.17,.012,0,2);for(let e=0;e<6;e++)O(.024,.024,.012,e===2?t.yel:t.gm,-.095+e*.038,-.345,.005,Te)}for(let e=0;e<3;e++)P(R,-.08+e*.08,.312,.015,0,e*.9-.6);for(let e=0;e<12;e++){let r=O(.028,.027,.01,e===11?t.red:t.gm,-.09+e%4*.04,.185-(e/4|0)*.038,.004,R),i=g(64,64,t=>{t.clearRect(0,0,64,64),t.fillStyle=Ev,t.font=`600 38px Oswald`,t.textAlign=`center`,t.fillText([`1`,`2`,`3`,`Ш`,`4`,`5`,`6`,`Д`,`7`,`8`,`9`,`СБ`][e],32,46)});n(new H(new wt(.022,.022),new ar({map:i,transparent:!0})),r.position.x,r.position.y,.0095,R)}O(.048,.088,.004,t.blk,.09,.165,.002,R);for(let e=0;e<4;e++){let n=x(.12,.5,.22);O(.008,.008,.003,n,.078,.195-e*.02,.005,R),O(.008,.008,.003,e===1?x(1.2,.16,.05):t.gm,.1,.195-e*.02,.005,R)}m(R,Array.from({length:8},(e,t)=>[-.09+t%4*.06,-.02-(t>>2)*.065,j()<.6?1:-1,.011]));for(let e=0;e<2;e++)P(R,-.06+e*.12,-.26,.021,0,e*2-.5);this.stick=new z,this.stick.position.set(-.064,-1.02,-.37),e.add(this.stick);{let e=new H(new it([[.075,0],[.08,.012],[.062,.02],[.068,.034],[.05,.042],[.056,.056],[.038,.064],[.043,.078],[.026,.088],[.018,.1]].map(e=>wv(e[0]*.5,e[1])),48),t.rub);this.stick.add(e);{let e=new St,n=(...e)=>new I(...e);e.add(new dn(n(0,.08,0),n(0,.315,0))),e.add(new yn(n(0,.315,0),n(0,.362,0),n(.022,.386,.028),n(.058,.386,.068)));let r=new H(new ta(e,90,.0115,16),t.dst);r.castShadow=r.receiveShadow=!0,this.stick.add(r);for(let e of[.115,.3])A(.015,.015,.014,t.gm,0,e,0,this.stick,24)}let n=this.head=new z;n.position.set(.064,.386,.08),this.stick.add(n),A(.015,.015,.03,t.gm,.064,.386,.08,this.stick,28).rotation.x=Math.PI/2;for(let e of[-1,1])A(.0062,.0062,.003,t.st,.064,.386,.08+e*.0165,this.stick,6).rotation.x=Math.PI/2;let r=new z;r.position.set(0,.014,0),r.rotation.x=-.12,n.add(r);let i=new H(new it([[.013,0],[.024,.004],[.021,.03],[.0235,.05],[.02,.072],[.0225,.092],[.0205,.112],[.024,.128],[.027,.146],[.022,.16],[0,.163]].map(e=>wv(...e)),48),t.blk);i.scale.z=1.22,i.castShadow=!0,r.add(i),O(.01,.036,.016,t.gm,0,.112,-.03,r).rotation.x=.2,A(.0065,.0065,.012,t.red,-.012,.16,.012,r,16).rotation.x=.5;let a=A(.0075,.006,.009,t.gm,.01,.164,.006,r,5);a.rotation.x=.3,A(.005,.005,.008,t.yel,-.024,.135,.01,r,12).rotation.z=1.57}{let n=this.side=new z,r=this.grip=new z;e.add(n),n.add(r),O(.064,.15,.235,t.gm,0,-.08,0,n),O(.07,.01,.245,t.dst,0,-.004,0,n),O(.016,.004,.19,t.blk,0,.003,0,n);for(let e of[-.108,.108])for(let r of[-.024,.024])A(.0036,.0036,.003,t.st,r,.0025,e,n,6);for(let e=0;e<=8;e++)O(e%4?.008:.014,.0012,.0014,t.st,.024,.0016,-.076+e*.019,n);let i=new H(new it([[.03,0],[.031,.006],[.022,.012],[.025,.019],[.017,.026]].map(e=>wv(...e)),48),t.rub);r.add(i);let a=new H(new it([[.014,.02],[.023,.026],[.0205,.048],[.023,.066],[.02,.086],[.022,.104],[.023,.118],[.019,.13],[0,.133]].map(e=>wv(...e)),48),t.blk);a.scale.z=1.2,a.castShadow=!0,a.rotation.x=-.1,r.add(a);let o=A(.0095,.0095,.009,t.st,.016,.124,-.002,r,18);o.rotation.z=Math.PI/2,A(.0055,.0055,.008,t.red,-.004,.134,-.012,r,14)}let lt=w(`#3c4238`,.85),ut=this.body=new z;e.add(ut);for(let n of[-1,1]){O(.115,.17,.014,t.dst,n*.16,-.945,-.735,e).rotation.x=-.45;for(let r=0;r<5;r++)O(.1,.006,.008,t.rub,n*.16,-1+r*.028,-.7-r*.0125,e).rotation.x=-.45;D([n*.16,-.88,-.765],[n*.16,-.72,-.8],.01,t.st,e,10)}yield;let ft=this.pilot=new iv({G:e,body:ut,M:t,stick:this.head,thr:this.thr[1],grip:this.grip});{let e=this.kb=new z;e.position.set(.172,-.66,-.27),e.rotation.set(-Math.PI/2+.17,0,-.08);for(let t of[-.055,.055]){let n=new H(new xt(.083,.005,12,56),lt);n.scale.z=2.2,n.rotation.x=Math.PI/2,n.position.set(0,t,-.092),e.add(n)}ft.leg[1].th.add(e),O(.128,.175,.006,t.dst,0,0,0,e);let r=this.kbT=g(512,700,(e,t,n)=>{e.fillStyle=`#d3c9a8`,e.fillRect(0,0,t,n),k(e,t,n,12,.2,`110,84,44`,160),e.fillStyle=`#2a2a33`,e.font=`600 34px Oswald`,e.fillText(`ПОЛЁТНОЕ ЗАДАНИЕ № 7`,40,60),e.font=`24px "PT Mono"`,[`Взлёт       23:40`,`М 2,7   ПВРД`,`М 5,4   ГПВРД`,`Н крейс   35 км`,`Цель     `+cf.ru.split(`,`)[0],...mf.map((e,t)=>` ${t+1} ${e.ru}`),`Уход   КАМЧАТКА`].forEach((t,n)=>e.fillText(t,44,120+n*46)),e.strokeStyle=`#a3201a`,e.lineWidth=4,e.strokeRect(34,278,430,48)}),i=n(new H(new wt(.112,.154),new ar({map:r,roughness:.9})),0,-.004,.0036,e);i.receiveShadow=!0,O(.05,.014,.01,t.st,0,.08,.006,e)}let pt=this.chair=new z;e.add(pt);let mt=this.rear=new z;e.add(mt);let ht=[0,-.8,.16],gt=this.pan=new z,_t=new z;gt.position.set(...ht),_t.position.set(0,-ht[1],-ht[2]),pt.add(gt),gt.add(_t),O(.46,.1,.24,t.rub,0,-.92,.23,_t);for(let e of[-1,1])O(.125,.1,.28,t.rub,e*.1675,-.92,-.01,_t);O(.42,.72,.1,t.leather,0,-.42,.37,pt).rotation.x=.1,O(.3,.2,.1,t.leather,0,0,.42,pt);for(let e of[-1,1])O(.035,.74,.13,t.gm,e*.235,-.36,.42,pt),O(.05,.16,.13,t.leather,e*.17,0,.385,pt);for(let e of[-1,1]){O(.026,.26,.46,t.gm,e*.269,-.84,.12,_t),O(.03,.018,.4,t.yel,e*.269,-.712,.12,_t);let r=new H(new xt(.036,.0085,12,56),t.red);r.scale.y=1.35,r.rotation.y=Math.PI/2,n(r,e*.266,-.665,-.135,_t),D([e*.262,-.71,-.135],[e*.262,-.8,-.1],.009,t.yel,_t)}let vt=(e,t,n)=>{let r=new di,i=[],a=[];for(let t of e)for(let e of t)i.push(...e),a.push(e[2]*.9+.5,(e[1]+Math.abs(e[0]))*.9);r.setAttribute(`position`,new B(i,3)),r.setAttribute(`uv`,new B(a,2)),r.computeVertexNormals();let o=new H(r,t);return o.castShadow=o.receiveShadow=!0,n.add(o),o},yt=pe.clone();yt.side=2,ey.push(yt),yield;for(let r of[-1,1]){let i=new H(new wt(.78,1.14),t.quilt),a=new H(new wt(.42,.815),t.quilt);i.rotation.y=a.rotation.y=-r*Math.PI/2,n(i,r*.612,-.48,.29).receiveShadow=!0,n(a,r*.612,-.6425,-.29).receiveShadow=!0,O(.07,.05,.62,pe,r*.585,.072,.36,e),O(.03,.93,.46,t.side,r*.618,-.7,-.68,e);let o=[r*.43,.18,-.8],s=[r*.668,.18,-.47],c=[r*.418,.208,-.795],l=[r*.418,.338,-.262],u=[r*.418,.35,.7],d=[r*.6,.092,-.44],f=[r*.6,.092,.7];vt([[o,s,l],[o,l,c],[s,d,l],[d,f,l],[f,u,l]],yt,he);for(let e=0;e<4;e++){let n=-.3+e*.3;D([r*.592,.1,n],[r*.418,.33,n],.012,t.side,he,8)}D([r*.5,.2,-.36],[r*.5,.2,.6],.008,t.dst,he,14),D([r*.475,.232,-.36],[r*.475,.232,.6],.0055,t.dst,he,12);for(let e=0;e<5;e++){let n=O(.052,.012,.022,t.alu,r*.49,.218,-.28+e*.2,he);n.rotation.z=-r*.9}O(.036,.074,.56,t.eq,r*.592,-.004,.36,e);for(let n=2;n<4;n++){let i=-.31+n*.27;O(.006,.06,.245,t.side,r*.5725,-.004,i,e);for(let n of[-1,1])for(let a of[-1,1])A(.0038,.0038,.003,t.bolt,r*.569,-.004+n*.022,i+a*.108,e,12).rotation.z=1.57}let m=new z;m.position.set(r*.556,-.405,.1),m.rotation.set(0,-r*Math.PI/2,0),e.add(m);let h=new z;h.rotation.x=-.2,m.add(h);let g=.86,_=.34,v=e=>r<0?e:-e,y=r<0?[`КИСЛОРОД · OXYGEN`,`АЗС · BREAKERS`,`ТРИММЕР · TRIM`]:[`ЭЛЕКТРО · POWER`,`АЗС · BREAKERS`,`СВЯЗЬ · RADIO`],b=ny(g,_,e=>{e.group(v(-.27),0,.28,.3,y[0]),e.group(v(.03),0,.28,.3,y[1]),e.group(v(.3),0,.2,.3,y[2]);for(let t of[-1,1])e.ao(v(-.27)+t*.066,.055,.056);for(let t=0;t<4;t++)e.ao(v(-.27)-.096+t*.064,-.075,.012),e.text([`ОСН`,`РЕЗ`,`АВАР`,`КОНТР`][t],v(-.27)-.096+t*.064,-.112,.0075);for(let t=0;t<5;t++){for(let n=0;n<7;n++)e.ao(v(.03)-.114+n*.038,.104-t*.052,.0075,.55),e.text(ty[(n+t*7+(r<0?0:17))%ty.length],v(.03)-.114+n*.038,.0868-t*.052,.0066),e.text(String(2+(n*7+t*3)%5*5),v(.03)-.114+n*.038+.0135,.104-t*.052,.0048,`#c8b98a`);t&&e.seam(v(.03),.1285-t*.052,.262,2e-4)}e.ao(v(.3),.055,.036),e.dial(v(.3),.055,.04,21);for(let t=0;t<3;t++)e.dial(v(.3)-.055+t*.055,-.075,.0165,6);e.tag(v(.3),.125,.085,.022,r<0?[`МЕХАНИЗМ ТРИММЕРА`,`МТ-6 · № 0417 · 1983`]:[`РАДИОСТАНЦИЯ Р-847`,`№ 2206 · 1983`]),e.tag(v(-.27),.128,.12,.018,[r<0?`КИСЛОРОД! МАСЛО ОПАСНО`:`ОТКЛЮЧИ ПЕРЕД ОСМОТРОМ`],1),e.hatch(v(-.27)+.032,-.128,.036,.007),e.seam(v(-.27),0,.292,.316),e.seam(v(.03),0,.288,.316),e.seam(v(.3),0,.216,.316);for(let[t,n]of[[-.27,.292],[.03,.288],[.3,.216]])for(let r of[-1,1])for(let i of[-1,1])e.screw(v(t)+r*(n/2-.006),i*.151,.0032);e.text(r<0?`КРЕН`:`ЧАСТОТА`,v(.3),-.012,.008);for(let t=0;t<3;t++)e.ao(v(.3)-.055+t*.055,-.075,.012),e.text([`1`,`2`,`3`][t],v(.3)-.055+t*.055,-.112,.0075);for(let t of[-1,1])for(let n of[-1,1])e.screw(t*.418,n*.157,.0045)});n(ay(g,_,.03,b,t.side),0,0,-.015,h).receiveShadow=!0,(r<0?[[`ЗАПАС`,`O2 · L`,20,4],[`ПОДАЧА`,`FLOW`,10,5]]:[[`ВОЛЬТЫ`,`VOLTS`,30,6],[`АМПЕРЫ`,`AMPS`,400,4]]).forEach(([e,r,i,a],o)=>{let s=v(-.27)+(o?.066:-.066),c=.043,l=oy({label:e,unit:r,max:i,maj:a}),u=new H(new nr(c,40),new ar({map:l,emissiveMap:l,emissive:`#ffb884`,emissiveIntensity:0,roughness:.6}));n(u,s,.055,.0015,h),this.faces.push(u.material);let d=new H(sy(c),t.gm);d.rotation.x=Math.PI/2,n(d,s,.055,.001,h);let f=n(new z,s,.055,.0045,h);f.add(new H(M(c),ee)),this.minis=this.minis??[],this.minis.push({n:f,v:0,to:[.82,.45,.93,.38][this.minis.length]}),n(new H(new nr(c*.99,40),E),s,.055,.0095,h).renderOrder=5});for(let e=0;e<4;e++)p.push([h,v(-.27)-.096+e*.064,-.075,e===2?-1:1,.0125,e===2]);for(let e=0;e<5;e++)for(let n=0;n<7;n++){let r=v(.03)-.114+n*.038,i=.104-e*.052,a=(n*5+e*3)%17==4;A(.0066,.007,.003,t.gm,r,i,.0015,h,18).rotation.x=1.57;let o=A(.0046,.005,a?.015:.009,(n+e*5)%11==3?t.red:t.blk,r,i,a?.0095:.0065,h,16);o.rotation.x=1.57,a&&(A(.0048,.0048,.002,t.yel,r,i,.0045,h,16).rotation.x=1.57)}P(h,v(.3),.055,.03,0,r*.6);for(let e=0;e<3;e++)P(h,v(.3)-.055+e*.055,-.075,.011,0,e*1.1);{let e=new H(new hi(.032,.2,12,40),r<0?t.dst:t.gm);e.rotation.x=1.57,n(e,r*.568,-.555,.5);for(let e of[.42,.58])n(new H(new xt(.0335,.004,12,56),t.alu),r*.568,-.555,e)}{let i=new z;i.position.set(r*.601,-.47,-.56),i.rotation.y=-r*Math.PI/2,e.add(i);let a=ny(.36,.44,e=>{e.group(0,-.085,.3,.22,r<0?`ТОПЛИВО · FUEL`:`ОБОГРЕВ · HEAT`),e.ao(0,.125,.055),e.dial(0,.125,.06,11),e.text(r<0?`ОБДУВ`:`ВЕНТ`,0,.048,.01),e.seam(0,.125,.32,.175),e.seam(0,-.09,.32,.245),e.hatch(0,-.207,.3,.006);for(let t of[-1,1])for(let n of[.19,.05,-.2])e.screw(t*.15,n,.0034);for(let t=0;t<3;t++)for(let n=0;n<5;n++)e.ao(-.11+n*.055,-.025-t*.06,.01,.6),e.text([`ВКЛ`,`РЕЗ`,`АВТ`][t],-.11+n*.055,-.049-t*.06,.0062);for(let t of[-1,1])for(let n of[-1,1])e.screw(t*.168,n*.208,.0045)});n(ay(.36,.44,.012,a,t.side),0,0,-.006,i).receiveShadow=!0;for(let e=0;e<3;e++)for(let t=0;t<5;t++)p.push([i,-.11+t*.055,-.025-e*.06,(t*3+e)%4?1:-1,.011]);n(new H(new xt(.042,.01,12,56),t.gm),0,.125,.006,i),n(new H(new _r(.036,32,20),t.blk),0,.125,.002,i),A(.014,.018,.03,t.dst,0,.125,.036,i,20).rotation.x=1.57}O(.3,.42,.3,t.side,r*.462,-.83,.51,e),O(.29,.2,.28,t.rub,r*.462,-.515,.52,e);for(let n=0;n<4;n++)O(.24,.008,.004,t.blk,r*.462,-.58+n*.035,.378,e);for(let n of[-1,1])O(.02,.05,.012,t.st,r*.462+n*.1,-.515,.376,e);O(.02,.4,1.05,t.side,r*.318,-.835,-.16,e)}this.footwell(t,e);for(let n=0;n<9;n++){let r=-.7+n*.055;if(r<-.54)for(let n of[-1,1])O(.185,.006,.012,t.dst,n*.2075,-1.052,r,e);else O(.6,.006,.012,t.dst,0,-1.052,r,e)}O(1.3,1.12,.05,t.quilt,0,-.5,.7,mt),O(.86,.02,.98,pe,0,.352,.215,he),O(1.22,.3,.05,t.quilt,0,.2,.7,mt);for(let e=0;e<3;e++)O(.82,.026,.035,t.alu,0,.33,-.14+e*.3,he);D([-.13,.29,.02],[.13,.29,.02],.01,t.yel,he,12);for(let e of[-1,1])D([e*.13,.29,.02],[e*.13,.345,.02],.01,t.yel,he,12);for(let n of[-1,1])O(.564,.92,.02,t.eq,n*.438,-.58,-.935,e);O(.312,.3,.02,t.eq,0,-.27,-.935,e),O(.312,.14,.02,t.eq,0,-.97,-.935,e);for(let n=0;n<4;n++)D([-.3,-.74-n*.036,-.8],[.3,-.74-n*.036,-.8],.008+n%2*.004,[t.dst,t.gm,t.dst,t.gm][n],e,14);for(let n of[-.2,0,.2])O(.022,.14,.012,t.alu,n,-.795,-.786,e);f.push(...p);{let e=new it([[0,0],[.0021,0],[.0024,.01],[.0036,.021],[.0038,.025],[.0026,.028],[0,.0285]].map(e=>wv(...e)),48),n=new Ce(.0062,.0068,.006,6),r=new Map;f.forEach(e=>(r.get(e[0])??r.set(e[0],[]).get(e[0])).push(e));let i=new hn;r.forEach((r,a)=>{let o=new ot(e,t.st,r.length),s=new ot(n,t.dst,r.length);o.castShadow=s.castShadow=!0,r.forEach(([,e,n,r,c,l],u)=>{let d=c/.0135;if(i.scale.setScalar(d),i.position.set(e,n,.002),i.rotation.set(Math.PI/2-r*.42,0,0),i.updateMatrix(),o.setMatrixAt(u,i.matrix),i.rotation.set(Math.PI/2,0,0),i.position.z=.003*d,i.updateMatrix(),s.setMatrixAt(u,i.matrix),l){O(.018,.034,.003,t.red,e,n-.002,.032,a);for(let r of[-1,1])O(.002,.034,.03,t.red,e+r*.009,n-.002,.017,a)}}),a.add(o,s)})}e.traverse(e=>{e.isMesh&&(e.material.transparent||(e.receiveShadow=!0),e.material.isMeshStandardMaterial&&(e.material.envMapIntensity=.5))}),this.coverM.envMapIntensity=1.4,t.st.envMapIntensity=1,this.l1=new we(`#ff3a1c`,0,1.9,1.7),this.l1.position.set(-.4,.2,-.3),this.l3=new we(`#ff3a1c`,0,1.9,1.7),this.l3.position.set(.42,-.18,-.28),e.add(this.l1,this.l3);let bt=this.l2=new dt(`#e2ecf2`,0,1.9,.78,.75,1.5);bt.position.set(.3,.235,.06),bt.target.position.set(-.05,-.4,-.76),bt.castShadow=!0,bt.shadow.mapSize.set(1024,1024),bt.shadow.camera.near=.05,bt.shadow.camera.far=2,bt.shadow.bias=-.0012,bt.shadow.normalBias=.002,bt.shadow.radius=4,e.add(bt,bt.target);{let e=new z;e.position.copy(bt.position),he.add(e),A(.014,.02,.035,t.blk,0,.012,.008,e,18).rotation.x=.9,this.bulb=n(new H(new nr(.013,20),new Sn({color:0})),-.006,-.008,-.012,e),this.bulb.lookAt(new I(-.05,-.4,-.76).add(N))}this.l4=new we(`#d6ecf6`,0,2.6,1.3),this.l4.position.set(0,.16,-.12),e.add(this.l4),this.l5=new we(`#ffb070`,0,.9,1.6),this.l5.position.set(0,-.7,-.6),e.add(this.l5),this.outside(!1);{let n=e=>e.userData.solo=!0;Object.values(t).forEach(n),[this.nm,this.bulb.material,this.tv,this.radio,...this.faces,...Object.values(this.lamps).map(e=>e.m)].forEach(n);for(let e of Object.values(this.ctl))n(e.lamp),e.face&&n(e.face);let r=[...this.hang.flatMap(e=>[e.reel,e.line,e.hook]),this.quad,this.pgM,this.side,this.grip,...this.sw.map(e=>e.k),...Object.values(this.ctl).map(e=>e.k).filter(Boolean),...this.thr,this.stick,this.head,this.modeL,this.pan,...ft.own,this.ball,this.card,...this.minis.map(e=>e.n),...Object.values(this.needles).flatMap(e=>[e.n,e.bug]).filter(Boolean),...ft.arms.flatMap(e=>[e.hand.g,e.hand.ring,e.hand.cuff.mesh,e.sl.mesh,e.tube.mesh,e.lace,...e.hand.fing.map(e=>e.mesh),e.hand.th.mesh]),ft.tors,...this.hits];for(let e of[this.stick,this.head,this.pan,...ft.leg.flatMap(e=>[e.th,e.sh]),...this.thr,...ft.arms.flatMap(e=>[e.hand.g,e.hand.ring]),ft.tors])C(e,r.filter(t=>t!==e));for(let e of[...this.hang.flatMap(e=>[e.reel,e.hook]),this.side,this.grip,this.roof,this.quad,this.chair,this.rear,this.body,this.J,this.well,...this.links])C(e,r);C(e,[...r,this.lid,this.pane,this.mon,this.ribbon,this.wellPlug,this.well,...this.links,this.roof,this.chair,this.rear,this.body])}{let e=this.oc=document.createElement(`canvas`);e.width=1152,e.height=800;let t=this.ot=new yr(e);t.colorSpace=Ct,t.generateMipmaps=!1,t.minFilter=tr,t.anisotropy=16,this.ov=new H(new wt(.292,.202),new Sn({map:t,transparent:!0,depthWrite:!1})),this.ov.position.set(0,-.145,.0105),this.ov.renderOrder=3,this.ov.visible=!1,a.add(this.ov)}{let e=this.strip3=new z;a.add(e),O(.3385,.052,.0215,t.blk,0,.004,.0108,e),O(.3385,.0012,8e-4,t.gm,0,-.0216,.0218,e);for(let n of[-1,1])O(.004,.04,.012,t.gm,n*.17,-.019,.01,e);let n=this.mt=new yr((this.dots=new xv).cv);n.colorSpace=Ct,n.anisotropy=16,this.mm=new Sn({map:n}),this.mp=e;let r=new H(new wt(.33,.33*20/144),this.mm);r.position.set(0,.0044,.022),e.add(r),this.led(``)}this.pw=0,this.nextC=0,this.tvCam=new bn(46,480/330,.5,3e4)}page(e){this.tvM.visible=!e,this.pgM.visible=!!e}keys(e,t){for(let n in this.caps){let r=this.caps[n];if(n[0]===`p`||e.page===2&&(n===`zin`||n===`zout`)){let i=+n[1]===e.page;r.m.color.set(i?`#8fe09a`:`#e4dcc4`).multiplyScalar((i?1.3:e.hover===n?1.1:.55)*Math.max(.1,this.pw)*e.lit),r.G.position.z+=((e.down===n?.0225:.0255)-r.G.position.z)*Math.min(1,t*30);continue}let i=n[0]===`t`?+n[1]:-1,a=e.on?e.need===n&&e.blink?1.5:i===e.sel?1.35:e.hover===n?1.1:.72:.06+.22*this.pw;r.m.color.set(e.on&&e.need===n&&e.blink?`#ffb23c`:e.on&&i>=0&&e.best(i)?`#8fe09a`:i===e.sel&&e.on?`#ffe2a0`:`#e4dcc4`).multiplyScalar(a*e.lit),r.G.position.z+=((e.down===n?.0225:.0255)-r.G.position.z)*Math.min(1,t*30)}for(let t of this.capT)t.color.set(`#e4dcc4`).multiplyScalar((e.on?.7:.06+.24*this.pw)*e.lit);let n=Math.min(1,t*12);this.aim.rotation.x+=(Math.max(-.5,Math.min(.5,e.ay))-this.aim.rotation.x)*n,this.aim.rotation.y+=(Math.max(-.5,Math.min(.5,e.ax))-this.aim.rotation.y)*n}led(e){this.dots.show(e)&&(this.mt.needsUpdate=!0)}range(e){for(let[t,n,r,i,a,o]of this.dials)n.map=n.emissiveMap=e?a:r,this.needles[t].max=e?o:i}lampAt(e){this.work=e?this.group.worldToLocal(e):null}outside(e){this.out=e,this.group.scale.x=e?.76:1,this.roof.scale.set(e?.8:1,e?.72:1,.835),this.body.visible=!e,this.reach=!e}RUN=.768;TILT=.43;slide(e){let t=this.tilt||0;for(let n of[this.rear,this.chair,this.body])n.position.y=-e*Math.sin(t),n.position.z=e*Math.cos(t);let n=this.wall??1;this.rear.visible=n>.001,this.rear.position.y-=1.35*(1-n);let r=this.reach&&e<.02;this.pilot.show(r)}bay(e,t){let n=[[-.251,0],[-.424,-.34],[-.039,-.34],[-.039,0]],r=.15,i=w(`#3a453c`,.8,.15,{side:2,emissive:`#ffb27a`,emissiveIntensity:.007}),a=[],o=[],s=(...e)=>{let t=a.length/3;for(let t of e)a.push(...t);o.push(t,t+1,t+2,t,t+2,t+3)};for(let e=0;e<3;e++){let[t,i]=[n[e],n[e+1]];s([-.15,...t],[r,...t],[r,...i],[-.15,...i])}for(let e of[-1,1])s(...n.map(t=>[e*r,...t]));let c=new di;c.setAttribute(`position`,new B(a,3)),c.setAttribute(`uv`,new B(new Float32Array(a.length/3*2),2)),c.setIndex(o);let l=new H(c.toNonIndexed(),i);l.geometry.computeVertexNormals(),l.receiveShadow=!0,e.add(l);for(let n of[-1,1]){O(.005,.222,.01,t.gm,n*.149,-.145,.001,e),O(.3,.005,.01,t.gm,0,-.145+n*.107,.001,e);for(let r of[-.22,-.145,-.07])A(.0036,.0036,.003,t.st,n*.158,r,.0015,e,6).rotation.x=Math.PI/2;for(let t of[-.09,-.19,-.29])O(.005,.2,.01,i,n*.147,-.15,t,e)}let u=new z;u.position.set(0,-.262,-.04),u.rotation.x=-Math.atan2(this.railD[0],this.railD[1]),e.add(u);let d=.315;for(let e of[-1,1]){let n=e*.098;for(let e of[-1,1])O(.004,.076,d,t.alu,n+e*.0315,0,-.1375,u),O(.008,.005,d,t.st,n+e*.0275,.0375,-.1375,u);O(.067,.005,d,t.alu,n,-.0385,-.1375,u);for(let e of[.004,-.12,-.24])for(let r of[-1,1])A(.011,.011,.005,t.dst,n+r*.0365,.012,e,u,20).rotation.z=Math.PI/2,A(.0045,.0045,.009,t.st,n+r*.0375,.012,e,u,6).rotation.z=Math.PI/2}{let e=[];for(let t=0;t<=84;t++)e.push(new yt(t%2?.0085:.0066,-t/84*.3));let n=new H(new it(e.reverse(),22),t.st);n.rotation.x=Math.PI/2,n.position.set(-.04,0,0),n.castShadow=n.receiveShadow=!0,u.add(n)}O(.05,.046,.016,t.gm,-.04,-.006,.01,u),O(.12,.006,.02,t.gm,0,-.033,.01,u),A(.015,.015,.02,t.brass,-.04,0,.012,u,24).rotation.x=Math.PI/2,O(.064,.06,.034,t.gm,-.03,.008,-.308,u),A(.024,.024,.09,t.dst,-.04,.052,-.262,u,32).rotation.x=Math.PI/2;for(let e of[-.225,-.299])A(.0262,.0262,.006,t.st,-.04,.052,e,u,32).rotation.x=Math.PI/2;O(.022,.012,.034,t.blk,-.04,.08,-.262,u);{let e=new Cn([[-.04,.084,-.25],[-.06,.11,-.225],[-.105,.118,-.23],[-.14,.095,-.27]].map(e=>new I(...e))),n=new H(new ta(e,60,.0048,20),t.rub);n.castShadow=!0,u.add(n)}{let t=g(512,160,(e,t,n)=>{e.fillStyle=`#c9bd94`,e.fillRect(0,0,t,n),e.strokeStyle=e.fillStyle=`#1c1a16`,e.lineWidth=6,e.strokeRect(10,10,t-20,n-20),e.textAlign=`center`,e.font=`600 50px Oswald`,e.fillText(`ПРИВОД ЭКРАНА`,t/2,74),e.font=`500 34px Oswald`,e.fillText(`РУКИ НЕ СОВАТЬ`,t/2,124)}),n=new H(new wt(.088,.0275),new ar({map:t,roughness:.6}));n.position.set(-.088,-.108,-.2395),e.add(n)}for(let t of[-.095,-.175,-.255])O(.294,.012,.01,i,0,t,-.334,e);for(let t of[-.02,.105])O(.01,.34,.008,i,t,-.225,-.335,e);O(.074,.056,.03,t.gm,.04,-.135,-.322,e),O(.066,.048,.004,t.dst,.04,-.135,-.306,e);for(let n of[-1,1])for(let r of[-1,1])A(.0028,.0028,.003,t.st,.04+n*.028,-.135+r*.019,-.303,e,6).rotation.x=Math.PI/2;for(let n=0;n<3;n++)A(.006,.006,.016,n?t.blk:t.red,.02+n*.02,-.17,-.322,e,12);{A(.006,.006,.01,t.gm,.118,-.046,-.06,e,16);let n=new H(new _r(.0052,32,20),new Sn({color:new V(1.6,.75,.3)}));n.position.set(.118,-.052,-.06),e.add(n)}this.nest(e,t)}nest(e,t){let n=217,r=(e=1,t=0)=>(n=n*16807%0x7fffffff,t+(e-t)*n/0x7fffffff),i=(e,t,n)=>new I(e,t,n),a=[`#c8c2ae`,`#8f2a1c`,`#2c4f7c`,`#b58a28`,`#39633f`,`#1b1c1d`,`#c8c2ae`,`#7d5a3a`].map(e=>w(e,.62,.02)),o=w(`#15161a`,.8),s=w(`#8d938f`,.32,.9),c=w(`#a5653a`,.36,.9),l=w(`#a9ada6`,.36,.8),u=w(`#4a5038`,.6,.2),d=w(`#5d3a20`,.5,.05),f=new En({color:`#9fb0a8`,transparent:!0,opacity:.34,roughness:.06,emissive:`#ff6a1c`,emissiveIntensity:.16}),p=this.heater=new Sn({color:new V(3.4,1.15,.22)}),m=this.halo=new vt({map:g(64,64,(e,t)=>{let n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`#fff`),n.addColorStop(.25,`rgba(255,255,255,.42)`),n.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)}),color:new V(.34,.105,.018),blending:2,transparent:!0,depthWrite:!1});this.valveG=f;let h=(t,n,r,i=26,a=6)=>{let o=new H(new ta(new Cn(t,!1,`catmullrom`,.5),i,n,a),r);return o.castShadow=o.receiveShadow=!0,e.add(o),o},_=(t,n,s,c=.0017)=>{let l=new Cn(t);for(let e=0;e<n;e++){let t=e/n*6.283+r(.6),o=s*Math.sqrt(r(1,.12)),u=r(2.4,-2.4);h(Array.from({length:9},(e,n)=>{let a=n/8,s=l.getPoint(a),c=t+u*a,d=1+.5*r(1,-1)*Math.sin(a*3.14);return i(s.x+Math.cos(c)*o*d,s.y+Math.sin(c)*o*d,s.z+Math.sin(c+1.6)*o*d*.7)}),c*r(1.25,.8),a[Math.floor(r(a.length-.01))])}let u=l.getLength(),d=Math.max(2,Math.round(u/.045));for(let t=1;t<d;t++){let n=new H(new xt(s*1.12+c*.6,.0016,12,56),o);n.position.copy(l.getPointAt(t/d)),n.quaternion.setFromUnitVectors(i(0,0,1),l.getTangentAt(t/d)),e.add(n)}},v=(e,t)=>(e.quaternion.setFromUnitVectors(i(0,1,0),t.clone().normalize()),e),y=(n,o,s,c,u,d,f)=>{let p=i(...c).normalize(),m=e=>[n+p.x*e,o+p.y*e,s+p.z*e];v(A(u*1.18,u*1.18,.005,t.gm,...m(0),e,6),p),v(A(u,u,.017,l,...m(.01),e,20),p),v(A(u*1.1,u*1.1,.006,t.dst,...m(.012),e,14),p),v(A(u*.72,u*.86,.01,t.blk,...m(.023),e,16),p),v(A(u*1.03,u*1.03,.0025,a[1+Math.floor(r(3.9))],...m(.0185),e,20),p),_([i(...m(.022)),i(...m(.045)),...d.map(e=>i(...e))],f,u*.52,.0014)};for(let[n,r,i,a]of[[-.088,-.108,.092,.036],[-.112,-.172,.044,.062],[.112,-.11,.05,.07]]){O(i,a,.07,u,n,r,-.2755,e),O(i+.006,a+.006,.004,t.dst,n,r,-.309,e);for(let o of[-1,1])for(let s of[-1,1])A(.0026,.0026,.003,t.st,n+o*(i/2-.005),r+s*(a/2-.005),-.2395,e,6).rotation.x=Math.PI/2}for(let n of[-.036,-.018,0,.018]){A(.0085,.009,.01,d,n,-.205,-.29,e,18),A(.0024,.0024,.024,t.dst,n,-.187,-.29,e,8),O(.007,.017,.005,t.gm,n,-.185,-.29,e);let r=new H(new hi(.0072,.022,12,40),f);r.position.set(n,-.185,-.29),e.add(r);for(let t of[-1,1])O(.0012,.013,.0012,p,n+t*.004,-.186,-.2895,e).castShadow=!1;{let t=new mt(m);t.position.set(n,-.185,-.276),t.scale.set(.034,.05,1),e.add(t)}A(.0012,.003,.005,t.st,n,-.1665,-.29,e,8)}O(.078,.007,.03,t.alu,-.009,-.213,-.29,e);for(let n=0;n<9;n++){let o=-.046+n*.0125;O(.0105,.016,.012,d,o,-.246,-.3,e),A(.003,.003,.004,t.brass,o,-.246,-.293,e,6).rotation.x=Math.PI/2,h([i(o,-.246,-.292),i(o+r(.004,-.004),-.236,-.281),i(o+r(.012,-.012),-.222,-.3+r(.01)),i(o+r(.03,-.03),-.205,-.315)],.0014,a[n%a.length],14),h([i(o,-.25,-.292),i(o+r(.004,-.004),-.266,-.28),i(o+r(.02,-.02),-.292,-.3),i(o+r(.05,-.05),-.315,-.322)],.0014,a[(n*3+1)%a.length],14)}for(let[t,n]of[[.098,-.176],[.118,-.176],[.138,-.176],[.098,-.202],[.118,-.202],[.138,-.202]])A(.0085,.0085,.036,l,t,n,-.296,e,18).rotation.x=Math.PI/2,A(.0062,.0062,.002,a[1+Math.floor(r(4))],t,n,-.277,e,16).rotation.x=Math.PI/2;let b=(n,r,a)=>{let o=n.map(e=>i(...e));h(o,r,a,60,12);for(let n of[1,o.length-2]){let i=o[n+(n>1?1:-1)].clone().sub(o[n]);for(let a of[0,.01])v(A(r*1.75,r*1.75,.0075,a?t.dst:t.brass,...o[n].clone().addScaledVector(i.clone().normalize(),a).toArray(),e,6),i)}};b([[-.146,-.06,-.115],[-.138,-.062,-.17],[-.138,-.068,-.228],[-.06,-.066,-.236],[.01,-.066,-.236],[.08,-.06,-.226],[.146,-.056,-.2]],.0056,s),b([[-.146,-.074,-.095],[-.139,-.078,-.175],[-.142,-.15,-.226],[-.14,-.225,-.25],[-.12,-.27,-.3],[-.11,-.3,-.336]],.0046,c),b([[.146,-.08,-.09],[.139,-.084,-.16],[.14,-.14,-.225],[.137,-.225,-.262],[.12,-.262,-.3],[.112,-.29,-.336]],.0062,s);{let n=-.018;A(.011,.011,.024,t.brass,n,-.066,-.236,e,6).rotation.z=Math.PI/2,A(.0032,.0032,.02,t.st,n,-.07,-.22199999999999998,e,10).rotation.x=Math.PI/2;let r=new H(new xt(.0125,.0026,12,56),t.red);r.position.set(n,-.07,-.212),e.add(r);for(let r of[0,1.571])O(.024,.0028,.0022,t.red,n,-.07,-.212,e).rotation.z=r+.5}{let n=g(128,128,(e,t)=>{e.fillStyle=`#0c0d0d`,e.fillRect(0,0,t,t),e.translate(64,64),e.fillStyle=`#e8dfc4`;for(let t=0;t<=10;t++)e.save(),e.rotate(-2.2+t*.44),e.fillRect(-2,-56,4,t%5?9:16),e.restore();e.rotate(.7),e.fillStyle=`#ff9a4a`,e.fillRect(-2.5,-44,5,52)}),r=new H(new nr(.0135,28),new ar({map:n,emissive:`#ffb884`,emissiveMap:n,emissiveIntensity:.12,roughness:.5}));A(.0155,.0155,.014,t.blk,.112,-.108,-.234,e,28).rotation.x=Math.PI/2,r.position.set(.112,-.108,-.2266),e.add(r)}y(-.118,-.128,-.25,[0,-1,.25],.0085,[[-.112,-.195,-.226],[-.08,-.262,-.246],[-.062,-.3,-.3]],9),y(-.094,-.128,-.25,[0,-1,.3],.0075,[[-.07,-.17,-.236],[-.05,-.158,-.262],[-.02,-.15,-.318]],7),y(-.068,-.128,-.25,[.2,-1,.3],.0085,[[-.04,-.16,-.25],[.01,-.15,-.262],[.05,-.12,-.3],[.09,-.066,-.33]],9),y(-.112,-.204,-.262,[.2,-1,.2],.008,[[-.07,-.236,-.262],[-.02,-.232,-.272],[.04,-.238,-.292],[.08,-.25,-.33]],8),y(.1,-.147,-.256,[-.2,-1,.3],.007,[[.084,-.215,-.262],[.05,-.256,-.272],[.01,-.276,-.3]],7),y(.126,-.147,-.256,[0,-1,.3],.007,[[.122,-.215,-.258],[.092,-.262,-.284],[.03,-.3,-.325]],7);for(let t of[-1,1]){let n=t*.14;O(.012,.052,.07,u,t*.1425,-.122,-.13,e);for(let e of[-.112,-.148])y(t*.136,-.112,e,[-t,-.2,-.1],.0062,[[t*.112,-.1,e-.03],[t*.118,-.086,-.2],[t*.1,-.074,-.255],[t*.06,-.09,-.32]],6);_([i(n,-.052,-.07),i(t*.126,-.066,-.13),i(t*.13,-.15,-.19),i(t*.118,-.19,-.232),i(t*.09,-.222,-.262),i(t*.03,-.27,-.32)],10,.0072)}_([i(-.146,-.05,-.14),i(-.08,-.052,-.2),i(0,-.05,-.222),i(.08,-.05,-.21),i(.146,-.05,-.15)],12,.0078),_([i(-.06,-.044,-.33),i(-.03,-.1,-.262),i(-.05,-.15,-.258),i(-.02,-.225,-.262),i(.03,-.3,-.3),i(.07,-.35,-.334)],11,.008),_([i(.03,-.044,-.33),i(.05,-.09,-.262),i(.078,-.15,-.25),i(.07,-.225,-.262),i(.08,-.262,-.28),i(.02,-.33,-.33)],10,.0072),_([i(.146,-.236,-.3),i(.06,-.226,-.262),i(-.04,-.262,-.262),i(-.1,-.246,-.276),i(-.146,-.236,-.3)],9,.0066);for(let e=0;e<12;e++){let t=r(.13,-.13),n=r(.13,-.13);h([i(t,-.05,-.32),i(t+r(.05,-.05),-.11,-.235-r(.03)),i((t+n)/2+r(.04,-.04),r(-.16,-.22),-.236-r(.03)),i(n,-.32,-.32)],r(.0019,.0012),a[e%a.length],30)}}footwell(e,t){let n=(e,t,n,r,i,a,o,s)=>{let c=new H(new gn(e,t,n),r);return c.position.set(i,a,o),c.castShadow=c.receiveShadow=!0,s.add(c),c},r=.085,i=.022,a=-1.055,o=-.815;n(1.3,.04,1.375,e.gm,0,-1.075,.11250000000000004,t);for(let r of[-1,1])n(.5650000000000001-r*i,.04,.32500000000000007,e.gm,(r*.735+i)/2,-1.075,-.7375,t),n(.515-r*i,.2550000000000001,.03,e.side,(r*.6849999999999999+i)/2,-.9825,-.83,t);for(let r of[-1,1])n(.442,.365,.03,e.side,r*.379,-.6725,-.83,t);n(.32,.15500000000000003,.03,e.side,0,-.7775,-.83,t);let s=Math.hypot(.19999999999999996,-.24),c=new z;c.position.set(i,-.955,-.695),c.rotation.x=-Math.atan2(.24,.19999999999999996),t.add(c);let l=.066,u=s/2,d=u-.022,f=-.15,p=[],m=[],h=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let e=0;e<4;e++){let[t,n]=[h[e],h[(e+1)%4]],i=p.length/3;p.push(t[0]*r,t[1]*u,0,n[0]*r,n[1]*u,0,n[0]*l,n[1]*d,f,t[0]*l,t[1]*d,f),m.push(i,i+1,i+2,i,i+2,i+3)}for(let e of[-1,1]){let t=p.length/3,n=e=>{let t=new I(...e);return c.updateMatrix(),t.applyMatrix4(this.kInv??=c.matrix.clone().invert())};for(let t of[[i+e*r,a,-.575],[i+e*r,-.855,o],[i+e*r,a,o]])p.push(...n(t).toArray());m.push(t,t+1,t+2)}let g=new di;g.setAttribute(`position`,new B(p,3)),g.setAttribute(`uv`,new B(new Float32Array(p.length/3*2),2)),g.setIndex(m),g.computeVertexNormals();let _=new H(g,new ar({color:`#2a3235`,roughness:.8,metalness:.3,side:2}));_.receiveShadow=!0,c.add(_);for(let t of[-1,1]){n(.012,s+.012,.01,e.st,t*.081,0,.004,c),n(r*2,.012,.01,e.st,0,t*u,.004,c),n(.009,d*2,.01,e.st,t*.062,0,-.145,c),n(l*2,.009,.01,e.st,0,t*(d-.004),-.145,c);for(let r=0;r<6;r++)n(.006,.006,.004,e.bolt,t*.081,-u+.025+r*(s-.05)/5,.01,c)}let v=this.pane=new H(new wt(l*2,d*2),new En({color:`#2a2214`,roughness:.04,transparent:!0,opacity:.14,ior:1.5}));v.position.z=f,c.add(v);let y=this.lid=new z;c.add(y),n(.14200000000000002,d*2+.01,.006,e.dst,0,0,0,y);for(let t=0;t<5;t++)n(l*2,.01,.004,e.st,0,-d+.035+t*(d*2-.07)/4,.004,y);this.lidK=0,this.lidH=d*2+.012,y.position.z=-.158,this.wellK=c,this.shaft()}shaft(){let e=this.beam=new dt(`#dfeaff`,0,3.4,.34,.12,1),t=this.wellK;e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.485,e.shadow.camera.far=3,e.shadow.bias=-8e-4,e.shadow.normalBias=.0015,e.shadow.radius=2,t.add(e,e.target);let n=[],r=[],i=[];for(let e=0;e<26;e++){let t=n.length/3;for(let[t,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(t,i,e/25),r.push(t,i);i.push(t,t+1,t+2,t,t+2,t+3)}let a=new di;a.setAttribute(`position`,new B(n,3)),a.setAttribute(`uv`,new B(r,2)),a.setIndex(i);let o=this.beamU={uS:{value:new I},uW:{value:new yt(.066,this.lidH/2-.006)},uC:{value:new V},uT:{value:0}},s=this.dust=new H(a,new Et({uniforms:o,transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`uniform vec3 uS; uniform vec2 uW; varying vec2 vE; varying float vK; varying vec3 vP;
      void main(){ float d=.02+position.z*1.0; vec3 p; p.z=-.150+d; float k=(p.z-uS.z)/(-.150-uS.z); p.xy=uS.xy+(position.xy*uW*1.10-uS.xy)*k; vE=position.xy*1.10; vK=position.z; vP=p; vec4 mvPosition=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mvPosition;
      }`,fragmentShader:`uniform vec3 uC; uniform float uT; varying vec2 vE; varying float vK; varying vec3 vP;
      float n3(vec3 p){ return .5+.5*sin(p.x*41.+sin(p.y*33.+uT*.21)*1.7)*sin(p.y*29.-uT*.13+sin(p.z*23.)*1.3)*sin(p.z*31.+uT*.17); }
      void main(){
      vec2 e=smoothstep(1.10,1.0-.35*vK,abs(vE)); float a=e.x*e.y*pow(1.-vK,1.6)*(.55+.9*n3(vP)); gl_FragColor=vec4(uC*a,1.);
      }`}));s.frustumCulled=!1,s.renderOrder=4,t.add(s)}shine(e,t,n,r){let i=this.beam,a=this.lidK,o=a*a*(3-2*a)*n*(.05+t),s=Math.sin(r||0),c=-s*.2+.012*Math.sin(e*.31),l=.05-.05*Math.abs(s),u=-.62;i.position.set(c,l,u),i.target.position.set(-c*.55,-l*.4,.7),i.intensity=5.2*o,i.shadow.autoUpdate=o>.004,i.color.setRGB(.86+.1*(1-t),.93,1-.12*(1-t)),this.beamU.uS.value.set(c,l,u),this.beamU.uT.value=e%1e3,this.dust.visible=o>.004,this.beamU.uC.value.copy(i.color).multiplyScalar(.05*o)}glance(e,t){let n=this.lidK=Math.max(0,Math.min(1,this.lidK+(t?e:-e)/.8)),r=n*n*(3-2*n);return this.lid.position.y=-r*this.lidH,this.lid.visible=n<.999,n>0&&n<1}monAt(e){let t=(t,n)=>{let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)},[n,r]=this.railD,i=this.RUN*t(.08,.9),a=this.TILT*t(.55,1),o=-.262+n*i,s=-.04+r*i,c=Math.cos(a),l=Math.sin(a),u=.117,d=.04;this.mon.position.set(0,o+u*c-d*l,s+u*l+d*c),this.mon.rotation.x=a;{let e=this.hs??[],n=+(e[0]?.m===3),r=+(e[1]?.m===3),i=this.shk??={l:0,r:0,roll:0,v:0},a=t(.3,.95),o=(e,t)=>i[e]+=(t-i[e])*.16;o(`l`,a*(1-.9*n)*(r&&!n?.5:1)),o(`r`,a*(1-.9*r)*(n&&!r?.6:1)),i.v+=(a*(r-n)*.062-i.roll)*.1-i.v*.24,i.roll+=i.v;let s=this.now=(this.now||0)+1/60,c=(e,t)=>Math.sin(s*e+t)*(.6+.4*Math.sin(s*e*.13+t)),l=.0085*i.l*c(83,1),u=.0085*i.r*c(79,2.4),d=Math.min(i.l,i.r),f=(n-r)*-.194,p=i.roll+(u-l)/.388;this.mon.rotation.z=p,this.mon.position.y+=(l+u)/2-i.roll*f,this.mon.position.x=.0045*d*c(71,0),this.mon.rotation.x+=.012*(i.l+i.r)/2*c(77,2)}let f=i>.002,[p,m]=this.links;p.visible=m.visible=this.well.visible=this.ribbon.visible=this.wellPlug.visible=f,f&&this.rk!==e&&(this.rk=e,this.pay());let h=Math.max(0,i-.36);p.position.set(0,-.262+n*h,-.04+r*h),m.position.set(0,o,s)}cables(e){let t=this.ck||0,n=this.hs??=[-1,1].map(e=>({q:e,m:0,t:0,e:0,tag:this.group.add(new hn).children.at(-1)})),r=t*t*(3-2*t)*Math.max(0,Math.min(1,(t-.5)/.4)),i=this.pilot;this.P.updateMatrix(),this.mon.updateMatrix(),n.forEach((r,a)=>{let o=i.arms[+(r.q>0)],s=o.grip&&o.grip.at[0]===r.tag,c=i.on&&!o.task&&!o.grip&&!o.back;if(this.away){if(r.m===3)return}else if(t<.97)s&&i.hold(r.q,null),r.m=0,r.t=0,r.e=Math.max(0,r.e-e/.35);else if(r.m===0)a&&n[0].m!==3||!c&&i.on||(r.m=1,r.t=0,i.on&&i.hold(r.q,[r.tag,0,0,0]));else if(r.m<3&&!o.task){if(r.t+=e,r.m===1&&r.t>.55)r.m=2,r.t=0;else if(r.m===2){let e=Math.min(1,r.t/.75);r.e=e*e*(3-2*e),r.t>.95?(r.m=3,r.e=1,s&&i.hold(r.q,null)):r.t>.75&&!r.c&&(r.c=1,this.clip=1)}}r.m<2&&(r.c=0),r.tag.position.set(0,0,0),r.tag.rotation.x=.78,r.lug=(r.lug??=new I).set(r.q*.194,-.05+this.J.position.y,-.018).applyMatrix4(this.mon.matrix).applyMatrix4(this.P.matrix)});for(let e of this.hang){let t=n[+(e.q>0)],{reel:i,line:a,hook:o,at:s}=e,c=t.lug,l=t.e,u=Math.abs(s.x)-.24,d=cy.set(s.x,s.y-.06,s.z),f=ly.set(c.x+e.q*(.03+u*.35),c.y+.085,s.z*.45+c.z*.55+.03);i.visible=a.visible=o.visible=!this.out,d.lerp(f,r).lerp(c,l),d.z+=Math.sin(l*Math.PI)*.035,o.position.copy(d);let p=ly.copy(s).sub(d),m=p.length();p.divideScalar(m),o.quaternion.setFromUnitVectors(uy,p),t.tag.position.addScaledVector(d,.5).addScaledVector(p,.017);let h=Math.max(.001,m-.052);a.position.copy(s).addScaledVector(p,-h/2),a.quaternion.copy(o.quaternion),a.scale.y=h,i.rotation.x=m/.017}}pay(){let e=this.mon,t=this.ribbon,n=t.userData.n,r=t.geometry.attributes.position,i=Math.cos(e.rotation.x),a=Math.sin(e.rotation.x),o=-.18,s=-.158,c=.035,l=-.046,u=e.position.y+c*i-l*a,d=e.position.z+c*a+l*i,f=u-o,p=d-s,m=Math.hypot(f,p)||1e-4,h=Math.min(.036,Math.sqrt(Math.max(0,1.0609-m*m))/28);for(let e=0;e<=n;e++){let t=e/n,i=h*Math.sin(t*7*6.2832)*Math.min(1,t*12,(1-t)*12),a=.05*m*4*t*(1-t),c=o+f*t+i*p/m-a,l=s+p*t-i*f/m;r.setXYZ(e*2,.031,c,l),r.setXYZ(e*2+1,.069,c,l)}r.needsUpdate=!0,t.geometry.computeVertexNormals()}recline(e,t,n){this.away=n;let r=t[3]*e;this.chair.rotation.x=r,this.chair.position.y-=t[0]*e,this.chair.position.z+=t[1]*e,this.pan.rotation.x=-.5*e,this.lk!==e&&(this.lk=e,this.pilot.lie(e,r,-t[0]*e,t[1]*e)),this.monAt(e),this.ck=e;{let t=Math.max(0,Math.min(1,(e-.12)/.45)),n=t*t*(3-2*t);this.side.visible=n>.001,this.side.position.set(-.326,-.628-.15*(1-n),-.195),this.grip.position.z=.055-.11*(this.thrU||0),this.grip.rotation.set(this.stick.rotation.x*1.3,0,this.head.rotation.z)}return e}hand(e,t,n=this.at[e],r=1){let i=this.hv??=new I;if(!n)return t();i.set(n[1],n[2],n[3]).applyMatrix4(n[0].matrixWorld).applyMatrix4(this.pilot.inv),this.pilot.reach(e,n,t,i.x<.1?-1:1,r)}update(e,t,n,r){this.crtT.value=t%1e3;let i=this.pw+=(n.power-this.pw)*Math.min(1,e*1.6),a=Math.abs(n.power-i)>.04&&i>.05&&Math.random()<.3?.4:1,o=n.on??{},s=(n.shield??0)**2,c=n.day*(1-s),l=1-Math.min(1,c*1.4),u=(.34+c*.5+.1*l)*i*a;for(let e of this.faces)e.emissiveIntensity=u,e.emissive.setRGB(1,.48-.33*l,.22-.155*l);for(let e of ey)e.emissiveIntensity=u*.7,e.emissive.setRGB(1,.43-.3*l,.16-.105*l),e.color.setRGB(1-.74*l,1-.72*l,1-.68*l);for(let e of[this.M.side,this.M.grn])e.userData.c??=e.color.clone(),e.color.copy(e.userData.c),e.color.multiplyScalar(1-.7*l);this.nm.emissiveIntensity=.5*i*a;let d=n.red||0;this.l1.intensity=(.05+.05*l)*i*a+d*.22,this.l3.intensity=(.03+.04*l)*i*a+d*.16,this.l5.intensity=(.035-.012*l+c*.05)*i*a,this.l5.color.setRGB(1,.43-.3*l,.16-.11*l),this.l2.color.setRGB(1,.84-.6*l,.9-.8*l);for(let n of this.minis)n.v+=(n.to*i-n.v)*Math.min(1,e*4),n.n.rotation.z=-(Sv+4.72*n.v)+Math.sin(t*31+n.to*9)*.004;this.work?(this.l4.position.copy(this.work),this.l4.intensity=1.1):this.l4.position.y!==.16&&this.l4.position.set(0,.16,-.12),this.work||(this.l4.intensity=(.006+.054*(1-l)+c*.6)*i*a);{let e=1-.45*s;this.l1.intensity*=e,this.l3.intensity*=e,this.l5.intensity*=e,this.shine(t,n.day,s,r.roll)}let f=n.shield??0;this.win.pose(0,re(f).sink),this.shut.update(f,r.heat??0,t),this.l4.intensity*=1-.45*f,this.l4.color.setRGB(.67+.33*this.shut.glow,.84-.36*this.shut.glow,.92-.72*this.shut.glow);{let e=n.rise??0,t=this.tilt=n.tilt??0,r=N.z+(n.run??0),i=Math.cos(t),a=Math.sin(t),o=N.y+e;this.group.rotation.x=this.win.group.rotation.x=-t,this.group.position.set(0,o-(this.out?.17:0),r),this.win.group.position.set(0,o-N.y*i-N.z*a,r+N.y*a-N.z*i)}this.l2.intensity=(.15-.03*l+c*.5)*(1-.8*s)*i*a,this.bulb.material.color.setRGB(5*i*a,(3.6-2.9*l)*i*a,(2-1.8*l)*i*a),this.radio.color.setScalar(i>.6?1.2:0),this.tv.uniforms.uT.value=t%100,this.tv.uniforms.uP.value=i>.7?1:i>.55?Math.random():0;let p={spd:r.v*3.6,mach:r.M,alt:r.alt/1e3,temp:r.T,rpm1:r.spool*(32+70*r.thr)*(r.mode?.1:1),rpm2:r.spool2*(32+69*r.thr)*(r.mode?.1:1),fuel:r.fuel,o2:o.oxy?128-r.time*.006:0,cab:Math.min(2.4,r.alt/1e3)};for(let a in this.needles){let o=this.needles[a];if(o.v+=((p[a]||0)*Math.min(1,i*1.2)-o.v)*Math.min(1,e*6),o.n.rotation.z=-(Sv+4.72*Math.max(-.01,Math.min(1.03,o.v/o.max)))+(r.spool>.1?Math.sin(t*47+o.max)*.005:0),o.bug){let e=n.bugs?.[a];o.bug.visible=e!=null&&i>.5,e!=null&&(o.bug.rotation.z=-(Sv+4.72*Math.min(1,e/o.max)))}}for(let t of this.sw)t.v+=((o[t.id]?1:-1)-t.v)*Math.min(1,e*16),t.k.rotation.x=Math.PI/2-t.v*.42;let m=1-(n.gyro??1);this.ball.quaternion.setFromEuler(new ut(r.pitch+m*(.9+.25*Math.sin(t*2.1)*!!o.inv),0,r.roll-m*(1.1+.3*Math.sin(t*2.9)*!!o.inv),`ZXY`)).multiply(new en().setFromAxisAngle(new I(0,1,0),-Math.PI/2-Math.PI/6)),this.card.rotation.y=r.hdg+Math.PI/2*0+Math.sin(t*1.3)*.01;let h={ram:r.mode===1,scram:r.mode===2,heat:r.T>2480,radar:n.radar,gear:r.gear>.5,ap:r.ap,fuel:r.fuel<12||r.mode===0&&r.ker<12,cam:n.cam};for(let e in h){let r=this.lamps[e],a=n.test||h[e]&&i>.5&&!(r.red&&t%.5>.28);r.m.color.setRGB(...a?r.red?[1.5,.13,.05]:[.28,.82,.36]:[.026,.022,.016])}for(let a in this.ctl){let o=this.ctl[a],s=n.need===a&&(i>.5||n.cold)&&t%.9<.5,c=n.hover===a;o.lamp.color.setRGB(...s?[4.2,1.9,.2]:c?[1.5,1.3,.8]:[.05,.035,.015]);let l=t=>o.v+=(t-o.v)*Math.min(1,e*9);o.face?(o.face.emissiveIntensity=({ap:r.ap,cam:n.cam,chart:0}[a]?.55:0)+(c?.12:0),o.k.position.z=.008-.003*l(+(n.down===a||this.pilot.touch===a))):a===`start`?o.k.position.z=.011-.006*l(+!!r.run):a===`brake`?o.k.position.z=.016*l(r.brake||n.airb?1:0)-.002:a===`chute`?o.k.position.z=.03*l(+!!n.chute):a===`gear`?o.k.rotation.x=-.62+1.24*l(+(r.gear>.5)):a===`prof`?o.k.rotation.x=.46-.92*l(+!!r.hi):a===`satp`?o.k.rotation.x=-.44+.88*l(+!!n.satp):a===`cycle`&&(o.k.rotation.z=(1-l(r.mode))*.85)}{let e=(pf/1e3+r.time+10800)%86400,t=[e/43200,e/3600,Math.floor(e)/60];this.clock.forEach((e,n)=>{e.rotation.z=-t[n]*2*Math.PI})}if(this.thr.forEach((e,t)=>{let n=r.thr;e.rotation.x=.3-n*.8}),this.thrU=r.thr,this.modeL.rotation.z+=((1-r.mode)*.9-this.modeL.rotation.z)*.12,this.stick.rotation.x+=(n.sp*.13-this.stick.rotation.x)*.15,this.head.rotation.z+=(-n.sr*.22-this.head.rotation.z)*.15,this.cables(e),this.pilot.update(e),t>this.nextC){this.nextC=t+.12;let e=this.cg;if(e.setTransform(2.5,0,0,2.5,0,0),e.fillStyle=`rgba(2,10,6,.62)`,e.fillRect(0,0,512,400),i>.4){e.setTransform(2.34,0,0,2.32,40,36),n.draw(e,t),e.setTransform(2.5,0,0,2.5,0,0);let r=e.createRadialGradient(256,200,130,256,200,330);r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(1,`rgba(0,0,0,.35)`),e.fillStyle=r,e.fillRect(0,0,512,400)}this.ct.needsUpdate=!0;let r=this.sg;r.setTransform(2,0,0,2,0,0),r.fillStyle=`rgba(2,10,6,.62)`,r.fillRect(0,0,1024,300),i>.4&&(r.setTransform(1.94,0,0,1.9,30,16),n.strip(r,t),r.setTransform(2,0,0,2,0,0)),this.st.needsUpdate=!0}}},fy=1152,py=800,my=768,hy=14,gy=16,_y=806,vy=332,yy=`#7dffae`,by=`#2f9a5c`,xy=`#17502f`,Sy=`#ffd36a`,Cy=`#ff8a6a`,wy=[[`0`,`ROUTE`,0,0,.5],[`1`,`TARGETS`,.5,0,.5],[`2`,`FILM`,0,1,.5],[`3`,`CONTROLS`,.5,1,.5],[`4`,`FLIGHT CHECKLIST`,0,2,1],[`direct`,`STRAIGHT TO TARGET`,0,3.3,1],[`undo`,`REMOVE LAST POINT`,0,4.3,1],[`fly`,`FLY THIS ROUTE`,0,5.3,1],[`home`,`BREAK FOR HOME`,0,6.3,1],[`stow`,`CLOSE`,0,7.6,1]].map(([e,t,n,r,i])=>({id:e,name:t,x:_y+n*vy,y:356+r*48,w:vy*i-(i<1?5:0),h:41})),Ty=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ey=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},e2=(e,t,n)=>{let r=Math.cos(n),i=Math.sin(n),a=Ty(t,e),o=Ef(t,e)*(1-r);return e.map((e,n)=>e*r+a[n]*i+t[n]*o)},t2=class{constructor(e,t,n,r,i){this.map=e.pgM,this.map.userData.id=`mfd`,this.map.userData.off=!0,this.hits=[this.map],this.src=t,this.mfd=n,this.nav=r,this.f=i,n.board=this,this.st={sheet:0,can:{},lines:[]},this.green=document.createElement(`canvas`),this.green.width=this.green.height=my}at(e){return[(e.x*fy-fy/2)/.93+fy/2,((1-e.y)*py-py/2)/.92+py/2]}pick(e){let[t,n]=this.at(e),r=wy.find(e=>t>e.x&&t<e.x+e.w&&n>e.y&&n<e.y+e.h);return r?{id:`bd:`+r.id,uv:e}:{id:t<782&&t>hy&&n>gy&&n<784?`map`:`board`,uv:e}}sq(e){let[t,n]=this.at(e);return[(t-hy)/my,(n-gy)/my]}open(){let{nav:e,f:t}=this,n=e.known?tp(t,W):t.hdg,r=e.known&&!e.locked?Math.max(700,Math.min(3e3,G(t,W)*.6)):3e3,i=np(t,n,r),a=Ey(Tf(i.lat,i.lon)),o=Tf(t.lat,t.lon),s=Ey(a.map((e,t)=>e*Ef(o,a)-o[t]));this.o=a,this.u=s,this.r=Ty(s,a),this.mfd.z=Math.min(3,3e3/r),this.grab=null}rad(){return 366*this.mfd.z}where(e){let[t,n]=this.at(e),r=(t-hy-my/2)/this.rad(),i=-(n-gy-my/2)/this.rad(),a=1-r*r-i*i;if(a<.01)return null;let o=Math.sqrt(a),s=this.o.map((e,t)=>e*o+this.r[t]*r+this.u[t]*i);return{lat:Math.asin(Math.max(-1,Math.min(1,s[2])))/uf,lon:Math.atan2(s[1],s[0])/uf}}snap(e){if(this.nav.known&&G(e,W)<260/this.mfd.z){let t=this.nav.over;e.lat=t.lat,e.lon=t.lon}return e}down(e){let{nav:t}=this;if(t.sheet)return t.down(...this.sq(e));let[n,r]=this.at(e);if(this.grab={x:n,y:r,r:this.r,u:this.u,o:this.o,far:!1,i:null},t.locked)return;let i=26;t.route.forEach((e,a)=>{if(a<t.idx)return;let o=Tf(e.lat,e.lon);if(Ef(o,this.o)<0)return;let s=Math.hypot(398+Ef(o,this.r)*this.rad()-n,400-Ef(o,this.u)*this.rad()-r);s<i&&(i=s,this.grab.i=a)})}move(e){let{nav:t,grab:n}=this;if(t.sheet)return t.move(...this.sq(e));if(!n)return;let[r,i]=this.at(e),a=r-n.x,o=i-n.y;if(Math.hypot(a,o)>9&&(n.far=!0),!n.far)return;if(this.mfd.next=0,n.i!=null&&t.route[n.i]){let r=this.where(e);r&&(Object.assign(t.route[n.i],r),t.dirty());return}let s=-a/this.rad(),c=-o/this.rad(),l=e2(n.o,n.u,s),u=e2(n.r,n.u,s),d=n.u;l=e2(l,u,c),d=e2(d,u,c),this.o=Ey(l),this.r=Ey(Ty(d,this.o)),this.u=Ty(this.o,this.r)}up(e){let{nav:t,grab:n}=this;if(t.sheet)return t.up();if(this.grab=null,!n)return;if(this.mfd.next=0,n.i!=null)return n.far&&t.route[n.i]&&this.snap(t.route[n.i]),t.dirty();if(n.far||t.locked)return;let r=this.where({x:((n.x-fy/2)*.93+fy/2)/fy,y:1-((n.y-py/2)*.92+py/2)/py});r&&t.add(this.snap(r))}zoom(e,t){if(this.nav.sheet)return this.nav.zoom(...this.sq(e),t);this.mfd.z=Math.max(1,Math.min(9,this.mfd.z*t)),this.mfd.next=0}update(e,t,n,r){e&&!this.on&&this.open(),this.on=e,this.map.userData.off=!e,this.st=t,this.hv=n,this.dn=r}paint(e,t){let{c:n}=e,{nav:r,st:i}=this,a=e.L.bind(e);if(n.save(),n.beginPath(),n.rect(hy,gy,my,my),n.clip(),!r.sheet)e.globe({r:this.r,u:this.u,o:this.o,rad:this.rad(),cx:398,cy:400});else if(r.sheet>2){let e=r.sheet===3?r.g.controls:r.g.checklist,t=Math.min(40,716/e.length),i=Math.min(25,t*.92);a(r.sheet===3?`CONTROLS`:`CHECKLIST`,30,52,30,`left`,`#eafff0`),e.forEach(([e,r],o)=>{let s=84+o*t;o%2&&(n.fillStyle=`rgba(30,110,66,.16)`,n.fillRect(20,s-t*.74,756,t));let c=(e,t,r,o)=>{n.font=i+`px "PT Mono"`;let c=n.measureText(e).width;a(e,t,s,c>r?i*r/c:i,`left`,o)};c(e,30,128,Sy),c(r,170,598,yy)})}else{if(this.fresh){this.fresh=!1;let e=this.green.getContext(`2d`);e.globalCompositeOperation=`source-over`,e.filter=r.sheet===1?`grayscale(1) contrast(1.2) brightness(.62)`:`grayscale(1) brightness(.85)`,e.imageSmoothingQuality=`high`,e.drawImage(this.src,0,0,my,my),e.filter=`none`,e.globalCompositeOperation=`multiply`,e.fillStyle=`#86ffb4`,e.fillRect(0,0,my,my),e.globalCompositeOperation=`source-over`}n.drawImage(this.green,hy,gy)}n.restore(),n.strokeStyle=xy,n.lineWidth=2,n.strokeRect(hy,gy,my,my);let o=i.lines.slice(0,8),s=Math.min(39,312/Math.max(1,o.length));o.forEach(([e,t],r)=>{let i=25;n.font=i+`px "PT Mono"`;let o=n.measureText(e).width;o>vy&&(i*=vy/o),a(e,_y,44+r*s,i,`left`,t?/9b1c1c/.test(t)?Cy:/1f5a2c/.test(t)?yy:Sy:yy)});for(let e of wy){let r=i.can[e.id]===!1,o=String(i.sheet)===e.id||i.need===e.id&&t%1<.5,s=!r&&this.hv===`bd:`+e.id,c=r?xy:e.id===`home`?Cy:yy;n.fillStyle=o?`#0f4a2a`:s?`#1c5a36`:this.dn===`bd:`+e.id?`#123c24`:`rgba(10,40,24,.55)`,n.fillRect(e.x,e.y,e.w,e.h),n.strokeStyle=r?xy:o?yy:by,n.lineWidth=2,n.strokeRect(e.x,e.y,e.w,e.h),a(e.name,e.x+e.w/2,e.y+29,24,`center`,o?`#eafff0`:c)}}},n2=class{constructor(e){this.g=e,this.level=0,this.on=!1,this.by=null,this.surprise=null}get left(){return Math.ceil((1-this.level)*150)}update(e,t){let n=this.g;this.surprise==null&&n.phase===`cruise`&&G(n.f,W)<60&&(this.surprise=!this.on,this.surprise&&n.msg(`Over the target, undetected`,5)),this.on||n.secret.lost||(this.level=Math.max(0,this.level+(t?e/150:-e/600)),t&&this.level>.6&&!this.told&&(this.told=!0,n.audio.warn()),this.level>=1&&(this.level=1,this.on=!0,this.by=t,n.audio.alarm(),n.nav.dirty(),n.msg(`Identified. All radars alerted`,8)))}},r2=cf.layers,i2=1e3,a2=1600,o2=i2/2,s2=o2*.985/51,c2=(e,t)=>{let n=(90-e)*s2,r=(t-df.lon)*uf;return[o2+n*Math.sin(r),o2+n*Math.cos(r)]},l2=(e,t)=>{let n=e-o2,r=t-o2;return{lat:90-Math.hypot(n,r)/s2,lon:(Math.atan2(n,r)/uf+df.lon+540)%360-180}},u2=r2.mid,d2=2**u2.z,f2=(e,t)=>{let n=(t+180)/360*d2,r=e*uf,i=(1-Math.asinh(Math.tan(r))/Math.PI)/2*d2;return[(n-u2.x)/u2.n*i2,(i-u2.y)/u2.n*i2]},p2=(e,t)=>({lon:(u2.x+e/i2*u2.n)/d2*360-180,lat:Math.atan(Math.sinh(Math.PI*(1-2*(u2.y+t/i2*u2.n)/d2)))/uf});function m2(e,t,n){let r=[],i={lat:e.lat,lon:e.lon,hdg:e.hdg},a=0,o=0,s=0,c=0,l=0,u=0,d=n.on?1:n.level,f=new Set,p=Cf(),m=t.findIndex(e=>G(e,W)<60),h=e.hi&&!e.back,g=0,_=Math.max(e.v,2950),v=_*_/(9.81*Math.tan(1.08))/1e3,y=h&&!e.dive?5800:e.v;for(;a<t.length&&o<26e3;){let n=t[a],b=G(i,n),x=rp(tp(i,n)-i.hdg);if(b<30||b<900&&Math.abs(x)>1.7){a++;continue}h&&((e.dive||a>m&&m>=0)&&(y=Math.max(3e3,y-1.9*12)),_=y,v=490+3300*Math.max(0,(_-3400)/2500));let S=Math.min(15,Math.max(4,b));Object.assign(i,np(i,i.hdg+Math.max(-S/v,Math.min(S/v,x)),S)),o+=S;let C=S/(h?_/1e3:3);g+=C;let w=0,T=!1;for(let e of p){let t=G(i,e);t<e.r&&(s+=S,f.add(e.name),w=Math.max(w,wf(t,e.r)),T||=gf(t))}d<1&&(d=Math.max(0,d+(w?C/150:-C/600)),w=0),c=Math.max(0,Math.min(1,c+(w||-.016666666666666666)*C)),u-=C,c>=1&&T&&u<=0&&(l++,u=44),r.push([i.lat,i.lon])}return{pts:r,km:o,sec:g,rad:s,shots:l,known:d>=1,names:[...f]}}var h2=class{constructor(e){this.g=e,this.cv=document.createElement(`canvas`),this.cv.width=this.cv.height=a2,this.sheet=0,this.route=[],this.idx=0,this.trail=[],this.drag=null,this.lines=[],fetch(`./geo/land.json`).then(e=>e.json()).then(e=>(this.land=i(e,e.objects.land),Promise.all([`500 21px Oswald`,`600 20px Oswald`,`14px "PT Mono"`].map(e=>document.fonts.load(e,`Жя1`))))).then(()=>this.bake()),this.img=new Image,this.img.src=`./`+cf.dir+`mid.webp`}get vw(){return(this.vws??=[])[this.sheet]??={x:0,y:0,z:1}}on(e,t){let n=this.vw;return[n.x+e*i2/n.z,n.y+t*i2/n.z]}zoom(e,t,n){let r=this.vw,[i,a]=this.on(e,t);r.z=Math.max(1,Math.min([14,18][this.sheet]??4,r.z*n)),r.z<1.02&&(r.z=1),this.pan(i-e*i2/r.z,a-t*i2/r.z)}pan(e,t){let n=this.vw,r=i2-i2/n.z;n.x=Math.max(0,Math.min(r,e)),n.y=Math.max(0,Math.min(r,t)),this.t=0}down(e,t){let n=this.sheet?f2:c2,[r,i]=this.on(e,t);if(this.held={x:e,y:t,vx:this.vw.x,vy:this.vw.y,far:!1},this.locked||this.sheet>1)return;let a=this.route.findIndex((e,t)=>t>=this.idx&&Math.hypot(n(e.lat,e.lon)[0]-r,n(e.lat,e.lon)[1]-i)<20/this.vw.z);this.drag=a<0?null:a}move(e,t){let n=this.held;if(!n||(Math.hypot(e-n.x,t-n.y)>.012&&(n.far=!0),!n.far))return;if(this.drag==null||!this.route[this.drag])return this.pan(n.vx-(e-n.x)*i2/this.vw.z,n.vy-(t-n.y)*i2/this.vw.z);let[r,i]=this.on(e,t);Object.assign(this.route[this.drag],this.sheet?p2(r,i):l2(r,i)),this.dirty()}up(){let e=this.held;if(this.held=null,this.drag!=null){if(e?.far&&!this.sheet){let e=this.route[this.drag];e&&this.known&&G(e,W)<220/this.vw.z&&Object.assign(e,this.over)}this.dirty(),this.drag=null}else e&&!e.far&&!this.locked&&this.sheet<2&&this.mark(...this.on(e.x,e.y))}get over(){return this.g.recon.long?np(W,-Math.PI/2,this.g.high?50:40):W}add(e){let t=this.cityIdx();this.locked||this.route.length-this.idx>=6||t>=0&&G(e,W)<60||(t>=0?this.route.splice(t,0,e):this.route.push(e),this.g.audio.click(),this.dirty())}mark(e,t){let n=this.cityIdx();if(this.sheet&&n>=0)return Object.assign(this.route[n],p2(e,t)),this.g.audio.click(),this.dirty();if(this.route.length-this.idx>=6)return;let r=this.sheet?p2(e,t):l2(e,t);this.known&&!this.sheet&&Math.hypot(c2(W.lat,W.lon)[0]-e,c2(W.lat,W.lon)[1]-t)<18/this.vw.z&&Object.assign(r,this.over),G(r,W)<60&&n>=0||(n>=0?this.route.splice(n,0,r):this.route.push(r),this.g.audio.click(),this.dirty())}get known(){return this.g.secret.opened}cityIdx(){return this.known?this.route.findIndex((e,t)=>t>=this.idx&&G(e,W)<60):-1}undo(){!this.locked&&this.route.length>this.idx&&(this.route.pop(),this.g.audio.click(),this.dirty())}dirty(){this.pred=null,this.t=0}bake(){this.base=!0;let e=this.shore=new Path2D;for(let t of this.land.features??[this.land])for(let n of t.geometry.type===`Polygon`?[t.geometry.coordinates]:t.geometry.coordinates)for(let t of n){let n=0;for(let[r,i]of t){let[t,a]=c2(Math.max(i,25),r);n++?e.lineTo(t,a):e.moveTo(t,a)}e.closePath()}this.t=0}sheetAt(){let e=this.vw,t=a2/i2*e.z,n=[this.sheet,e.x,e.y,e.z,this.img.complete,this.near?.filter(e=>e.complete).length].join();if(n===this.vkey)return this.vc;this.vkey=n;let r=this.vc??=document.createElement(`canvas`);r.width&&r.width===a2||(r.width=r.height=a2);let i=r.getContext(`2d`);return i.setTransform(t,0,0,t,-e.x*t,-e.y*t),this.sheet?this.photo(i,e):this.print(i,e.z),r}land0(e){if(!this.shore)return!1;let t=this.tc??=document.createElement(`canvas`).getContext(`2d`),[n,r]=c2(e.lat,e.lon);return t.isPointInPath(this.shore,n,r,`evenodd`)}photo(e,t){if(e.fillStyle=`#222`,e.fillRect(0,0,i2,i2),e.imageSmoothingQuality=`high`,e.filter=`grayscale(1) contrast(1.25) brightness(1.5) sepia(.25)`,this.img.complete&&e.drawImage(this.img,0,0,i2,i2),t.z>2){this.near??=Object.entries(r2).filter(([,e])=>e.z>u2.z).map(([e,t])=>Object.assign(new Image,{src:`./`+cf.dir+e+`.webp`,l:t}));for(let n of this.near)if(n.complete&&n.naturalWidth){let r=n.l,i=2**(r.z-u2.z),a=r.n/i/u2.n*i2,o=(r.x/i-u2.x)/u2.n*i2,s=(r.y/i-u2.y)/u2.n*i2;o<t.x+i2/t.z&&o+a>t.x&&s<t.y+i2/t.z&&s+a>t.y&&e.drawImage(n,o,s,a,a)}}e.filter=`none`}print(e,t){let n=t**-.82,r=(t,r,i)=>{e.save(),e.translate(t,r),e.scale(n,n),i(),e.restore()};e.fillStyle=`#b9b092`,e.fillRect(0,0,i2,i2),e.save(),e.beginPath(),e.arc(o2,o2,51*s2,0,7),e.clip(),e.fillStyle=`#8d9c98`,e.fillRect(0,0,i2,i2),e.fillStyle=`#c4b994`,e.fill(this.shore,`evenodd`),e.strokeStyle=`#4d4632`,e.lineWidth=.8/t,e.stroke(this.shore),e.strokeStyle=`rgba(50,60,58,.38)`,e.lineWidth=.6/t;let i=t>5?2:t>2.4?5:10,a=t>5?5:15;for(let t=40;t<90;t+=i)e.beginPath(),e.arc(o2,o2,(90-t)*s2,0,7),e.stroke();for(let t=0;t<360;t+=a){let[n,r]=c2(39,t),[i,a]=c2(88,t);e.beginPath(),e.moveTo(i,a),e.lineTo(n,r),e.stroke()}e.font=`14px "PT Mono"`,e.fillStyle=`#4d4a3a`;for(let t of[50,60,70,80]){let[n,i]=c2(t,df.lon+90);r(n,i,()=>e.fillText(t+`°`,3,-3))}e.font=`500 21px Oswald`,e.fillStyle=`rgba(60,45,30,.8)`;for(let[t,n,i]of[[`С С С Р`,63,95],[`К А Н А Д А`,60,-103],[`С Ш А`,43.5,-106],[`АЛЯСКА`,65.5,-153],[`ГРЕНЛАНДИЯ`,73,-40],[`СЕВ. ЛЕДОВИТЫЙ ОКЕАН`,84,178],[`ТИХИЙ ОКЕАН`,46,-165]]){let[a,o]=c2(n,i);e.textAlign=`center`,r(a,o,()=>e.fillText(t,0,0))}for(let n of Cf()){let[i,a]=c2(n.lat,n.lon),o=n.r/111.2*s2;e.fillStyle=n.sure?`rgba(150,30,24,.16)`:`rgba(150,30,24,.06)`,e.strokeStyle=n.sure?`rgba(150,30,24,.75)`:`rgba(150,30,24,.5)`,e.setLineDash(n.sure?[4/t,3/t]:[2/t,9/t]),e.lineWidth=1.1/t,e.beginPath(),e.arc(i,a,o,0,7),e.fill(),e.stroke(),e.setLineDash([]),e.fillStyle=`#8a1c18`,e.font=`600 15px Oswald`,r(i,a,()=>{e.fillText(n.name,0,{КОМОКС:24,"КЕЙП-ПАРРИ":24,"КЕМБРИДЖ-БЕЙ":-14}[n.key]??-7),e.fillRect(-2,-2,4,4)})}e.restore(),e.textAlign=`left`,e.fillStyle=`#3b3626`,e.font=`600 19px Oswald`,e.fillText(`ПОЛЁТНАЯ КАРТА  ·  АРКТИКА`,18,32),e.font=`14px "PT Mono"`,e.fillText(`ГЕНЕРАЛЬНЫЙ ШТАБ. ИЗД. 1983 Г.`,18,52),e.fillStyle=`#9b1c1c`,e.font=`600 17px Oswald`,e.fillText(`СОВ. СЕКРЕТНО`,846,32),e.strokeStyle=`rgba(70,55,35,.22)`,e.lineWidth=2/Math.sqrt(t);for(let t of[250,500,750])e.beginPath(),e.moveTo(t,0),e.lineTo(t,i2),e.moveTo(0,t),e.lineTo(i2,t),e.stroke();let o=e.createRadialGradient(780,860,20,780,860,60);o.addColorStop(0,`rgba(90,55,20,0)`),o.addColorStop(.86,`rgba(90,55,20,.04)`),o.addColorStop(.93,`rgba(90,55,20,.32)`),o.addColorStop(1,`rgba(90,55,20,0)`),e.fillStyle=o,e.fillRect(700,780,160,160)}track(e){let t=this.trail.at(-1);(!t||G({lat:t[0],lon:t[1]},e)>(G(e,W)<200?4:40))&&this.trail.push([e.lat,e.lon])}draw(e,t){if(t<(this.t||0)||!this.base)return;this.t=t+.2;let n=this.cv.getContext(`2d`),r=this.sheet?f2:c2,i=this.vw,a=i.z,o=a2/i2*a,s=a**-.82,c=(e,t,r)=>{n.save(),n.translate(e,t),n.scale(s,s),r(),n.restore()};if(n.setTransform(o,0,0,o,-i.x*o,-i.y*o),this.fresh=!0,this.sheet>1)return this.sheet===2?this.film(n):this.sheet===3?this.keys(n):this.check(n);(!this.pred||this.sheet!==this.ps||t>this.pt)&&(this.pred=m2(e,this.route.slice(this.idx),this.g.alert),this.ps=this.sheet,this.pt=t+1.5),n.save(),n.setTransform(1,0,0,1,0,0),n.drawImage(this.sheetAt(),0,0),n.restore(),this.sheet&&(n.font=`600 20px Oswald`,mf.forEach((e,t)=>{let[i,a]=r(e.lat,e.lon),o=this.g.recon.best[e.id];n.strokeStyle=n.fillStyle=o?`#7ddc8a`:`#ff5a40`,n.lineWidth=2,c(i,a,()=>{n.strokeRect(-13,-13,26,26);let r=`${t+1} ${e.en.split(`:`)[0].toUpperCase()}${o?`  ON FILM`:``}`,i=n.measureText(r).width;n.fillStyle=`rgba(10,8,6,.72)`,n.fillRect(18,-13,i+10,25),n.fillStyle=o?`#7ddc8a`:`#ffd9cc`,n.fillText(r,23,6)})}),n.fillStyle=`#f4ecd2`,n.fillText(`РАЙОН ЦЕЛИ. МОЗАИКА «КОСМОС», 1983`,18,32));let l=(e,t,i,a=[])=>{n.strokeStyle=t,n.lineWidth=i*s,n.setLineDash(a.map(e=>e*s)),n.beginPath(),e.forEach(([e,t],i)=>{let[a,o]=r(e,t);i?n.lineTo(a,o):n.moveTo(a,o)}),n.stroke(),n.setLineDash([])},u=this.sheet?`#ff5a40`:`#9b1c1c`,d=this.sheet?`#f4ecd2`:`#1f2c4a`;l([...this.trail,[e.lat,e.lon]],d,2.4),l([[e.lat,e.lon],...this.pred.pts],u,2.4,[9,5]);{let t=this.g.jets.post;if(!this.sheet){let[i,a]=r(t.lat,t.lon);n.strokeStyle=n.fillStyle=`#9b1c1c`,n.lineWidth=2*s,this.g.high&&!e.back&&(t.sure||n.setLineDash([3*s,8*s]),n.beginPath(),n.arc(i,a,t.R/111.2*s2,0,7),n.stroke(),n.setLineDash([]),n.globalAlpha=.1,n.fill(),n.globalAlpha=1),n.font=`600 15px Oswald`,c(i,a,()=>{n.beginPath(),n.moveTo(-10,-3),n.lineTo(10,-3),n.lineTo(6,4),n.lineTo(-7,4),n.fill(),n.fillRect(0,-8,4,5),n.fillText(`АВИАНОСЕЦ`+(t.sure?``:` ?`),14,4)})}}let f=(e,t,r,i)=>{n.font=`600 20px Oswald`,n.fillStyle=i,n.fillText(r,e,t)};if(!this.sheet)for(let[e,i,a]of[[df,`ПОЛЫНЬ`,`#1f2c4a`],[ff,`ПРИЧАЛ · PIER`,`#1f2c4a`],[W,`ЯНТАРЬ · AMBER`,`#9b1c1c`]]){if(e===W&&!this.known)continue;let[o,s]=r(e.lat,e.lon);c(o,s,()=>{n.strokeStyle=a,n.lineWidth=2,n.beginPath(),n.arc(0,0,6+(e===W?2*Math.sin(t*4):0),0,7),n.stroke(),f(11,5,i,a)})}this.route.forEach((e,t)=>{if(t<this.idx)return;let[i,a]=r(e.lat,e.lon);c(i,a,()=>{n.fillStyle=u,n.beginPath(),n.moveTo(0,-9),n.lineTo(8,6),n.lineTo(-8,6),n.fill(),f(9,-7,`ППМ-`+(t+1),u)})});{let[t,i]=r(e.lat,e.lon),a=np(e,e.hdg,5),[o,s]=r(a.lat,a.lon);n.save(),n.translate(t,i),n.scale(a,a),n.rotate(Math.atan2(o-t,-(s-i))),n.fillStyle=d,n.beginPath(),n.moveTo(0,-14),n.lineTo(9,11),n.lineTo(0,6),n.lineTo(-9,11),n.fill(),n.restore()}let p=this.pred,m=this.cityIdx()>=0||this.g.phase===`egress`,h=`#1f5a2c`,g=`#9b1c1c`;this.lines=[[`${Math.round(p.km).toLocaleString(`en`)} km, ${this.g.high?Math.round(p.sec/60)+` min`:Math.round(p.km/180)+` min at Mach 10`}`],[this.g.alert.on?`Radars: they know`:p.known?`Radars will identify you`:p.rad?`Seen, but not for long enough`:`Radar: route is clear`,this.g.alert.on||p.known?g:h],this.g.high&&!e.back?this.g.jets.line(h,g):[p.shots?`Missile launches: ${p.shots}`:`No missile launches`,p.shots?g:h],[this.known?m?`Route crosses the target`:`Route misses the target`:`Target: in the packet`,m?h:g]],this.g.guide&&this.lines.push([`Click: add a point`],[`Drag: move or turn`],[`Right-click: remove`],[`Scroll: zoom`])}film(e){e.fillStyle=`#c9c0a0`,e.fillRect(0,0,i2,i2),e.fillStyle=`#241f16`,e.font=`600 26px Oswald`,e.textAlign=`left`;let t=this.g.recon.photos;e.fillText(`ПЛЁНКА АФА-217`,34,48),e.textAlign=`right`,e.fillText(`${this.g.recon.left} FRAMES LEFT`,966,48),e.textAlign=`left`;let n=Math.max(0,Math.ceil(t.length/6)-4)*6;for(let r=0;r<4;r++){let i=70+r*228,a=t.slice(n+r*6,n+r*6+6);if(!a.length)break;let o=a.length*157+9;e.fillStyle=`#0f0d0a`,e.fillRect(34,i,o,216),e.fillStyle=`#c9c0a0`;for(let t=41;t<34+o-10;t+=19.6)e.fillRect(t,i+6,10,9),e.fillRect(t,i+201,10,9);a.forEach((t,a)=>{let o=43+a*157;e.drawImage(t.thumb,o,i+22,148,148),e.fillStyle=`#e9dfc4`,e.font=`500 19px Oswald`,e.fillText(`${n+r*6+a+1}  ${t.T?t.T.en.split(`:`)[0]:``}`,o+2,i+191,144)})}t.length||(e.fillStyle=`#5f553f`,e.textAlign=`center`,e.font=`500 34px Oswald`,e.fillText(`No frames exposed yet`,500,500),e.textAlign=`left`);let r=Object.keys(this.g.recon.best).length;this.lines=[[`${r} of 5 targets on film`,r===5?`#1f5a2c`:void 0],[`${t.length} frames exposed`]]}keys(e){this.list(e,`УПРАВЛЕНИЕ  ·  CONTROLS`,this.g.controls),this.lines=[[`Most of these can also be`],[`clicked in the cockpit.`]],this.g.guide&&this.lines.push([`Point at a control to see`],[`its name and key.`])}list(e,t,n){e.fillStyle=`#c9c0a0`,e.fillRect(0,0,i2,i2),e.fillStyle=`#241f16`,e.font=`600 32px Oswald`,e.textAlign=`left`,e.fillText(t,40,58);let r=Math.min(42,890/n.length);n.forEach(([t,n],i)=>{let a=104+i*r;i%2==0&&(e.fillStyle=`rgba(60,45,30,.08)`,e.fillRect(28,a-r*.72,944,r)),e.fillStyle=`#8f1d16`,e.font=`600 23px Oswald`,e.fillText(t,40,a,200),e.fillStyle=`#241f16`,e.font=`500 23px Oswald`,e.fillText(n,250,a,710)})}check(e){this.list(e,`КОНТРОЛЬНАЯ КАРТА  ·  CHECKLIST`,this.g.checklist),this.lines=[[`Work from top to bottom.`],[`Overhead: battery to`],[`hydrogen, and generators.`],[`Shelf: start button.`]]}},g2=1024,_2=1152,v2=800,y2=_2/v2,b2=`float lh(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float ln(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(lh(i),lh(i+vec2(1,0)),f.x),mix(lh(i+vec2(0,1)),lh(i+vec2(1,1)),f.x),f.y); }
  vec3 lens(sampler2D t,vec2 v,vec4 c,float T,float E){ // c: smear x y, defocus, aspect. Boundary-layer shimmer, smear, film, falloff
    vec2 q=v-.5; q*=1.+dot(q,q)*.07-.018; vec2 u=q+.5; u+=(vec2(ln(v*11.+vec2(0.,T*5.)),ln(v*11.+vec2(9.,T*5.)))-.5)*.0005; vec3 s=vec3(0.); for(int i=0;i<16;i++){ float f=float(i); vec2 d=vec2(cos(f*2.4),sin(f*2.4))*sqrt((f+.5)/16.)*c.z*vec2(1.,c.w); s+=texture2D(t,u+c.xy*(f/15.-.5)+d).rgb; } s/=16.;
    float l=dot(s,vec3(.42,.46,.12))*E; l=max(0.,l-.045)*1.25; l=l*(1.+l*.25)/(1.+l); l=pow(l,.62)*1.22; l=mix(l,smoothstep(.03,1.,l),.55); l*=1.-dot(v-.5,v-.5)*.95; vec3 hue=clamp(s/max(dot(s,vec3(.42,.46,.12)),1e-4)-1.,-.8,1.5); return l*(1.+hue)+.012; }`,x2=`uniform vec4 H[14]; uniform float asp; float hh(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  float heat(sampler2D t,vec2 v,vec2 d,float f,float E,float T){ vec3 c=vec3(0.); for(int i=0;i<16;i++){ float k=float(i); c+=texture2D(t,v+d*(k/15.-.5)+(f+.0011)*vec2(cos(k*2.4),sin(k*2.4))*sqrt((k+.5)/16.)).rgb; } c*=E/16.; float l=dot(c,vec3(.6,.32,.08)); l=l/(l+.30); float veg=clamp((c.g-c.r)/(c.g+1e-4)*2.2,0.,1.), sea=clamp((c.b-c.r)/(c.b+1e-4)*1.5-.35,0.,1.);
    l=l<.60?l:max(.10,1.20-l*1.15); l*=1.-.45*veg; l*=1.-.62*sea; l=smoothstep(.04,.72,l)*.62+.05; for(int i=0;i<14;i++){ vec2 q=(v-H[i].xy)*vec2(asp,1.); float r=length(q)/max(H[i].z,1e-4); l+=H[i].w*(exp(-r*r*3.)*1.1+.20*exp(-r*1.1)); } l+=(hh(floor(v*vec2(620.,430.))+T*7.)-.5)*.018; l*=1.-dot(v-.5,v-.5)*.6; return clamp(l,0.,1.); }`,S2=class{constructor(e){this.g=e,this.ir=!1,this.spots=Array.from({length:14},()=>new er),this.cam=new bn(6,1,.5,6e3),this.reset(),this.rt=new ei(g2,g2,{type:tn,samples:4}),this.out=new ei(g2,g2),this.sc=new Si,this.oc=new bi(-1,1,1,-1,0,1),this.m=new Et({depthTest:!1,uniforms:{ir:{value:0},H:{value:this.spots},asp:{value:1},t:{value:this.rt.texture},d:{value:new yt},f:{value:0}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:x2+`varying vec2 v; uniform sampler2D t; uniform vec2 d; uniform float f,ir; void main(){ if(ir>.5){ gl_FragColor=vec4(vec3(heat(t,v,d,f,1.,3.)),1.); return; } vec3 c=vec3(0.); for(int i=0;i<24;i++){ float k=float(i); c+=texture2D(t,v+d*(k/23.-.5)+f*vec2(cos(k*2.4),sin(k*2.4))*sqrt((k+.5)/24.)).rgb; } c/=24.; float l=dot(c,vec3(.34,.5,.16)); gl_FragColor=vec4(vec3(pow(l/(l+.35),.6)),1.); }`}),this.sc.add(new H(new wt(2,2),this.m)),this.feed=new ei(_2,v2,{type:tn,samples:4}),this.pip=new ei(_2,v2,{type:tn,generateMipmaps:!0,minFilter:mi,depthBuffer:!1}),this.lc=new er(0,0,0,y2),this.lm=new Et({depthTest:!1,uniforms:{ir:{value:0},H:{value:this.spots},asp:{value:y2},t:{value:this.feed.texture},c:{value:this.lc},T:{value:0},E:{value:1},k:{value:0}},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D t; uniform vec4 c; uniform float T,E,k,ir; ${b2} ${x2} void main(){ vec3 x=ir>.5?vec3(heat(t,v,c.xy,c.z,E,floor(T*24.)))*vec3(.98,1.,.97):lens(t,v,c,T,E); gl_FragColor=vec4(x*(1.-k),1.); }`}),this.ls=new Si,this.ls.add(new H(new wt(2,2),this.lm))}soft(){return Math.max(0,this.res-1.6)*.55/(this.slant*1e3*this.fov*uf)}look(){let e=this.fov*uf,t=1/60/this.slant/e;return this.lc.set(this.vel[0]*t,this.vel[1]*t,Math.min(.02,this.defocus*.012+this.soft()),this.lc.w),this.lc}live(e,t,n,r){let i=this.cam;i.fov=this.fov,i.aspect=y2,i.updateProjectionMatrix(),i.updateMatrixWorld(!0),t.prep(i,v2),this.g.tvSplat&&t.drawSplats(i,_2,v2),e.autoClear=!1,e.setRenderTarget(this.feed),e.clear(),e.render(t.scene,i),t.unsplat(),this.look(),this.lc.w=y2,this.lm.uniforms.ir.value=+!!this.hot(1.44),this.lm.uniforms.T.value=n%100,this.lm.uniforms.E.value=r,this.lm.uniforms.k.value=+(this.shut>0),e.setRenderTarget(this.pip),e.render(this.ls,this.oc),e.setRenderTarget(null)}hot(e){let t=this.spots;if(!this.ir||!this.long)return!1;let n=this.slant*Math.tan(this.fov*uf/2)*2,r=[],i=(t,i,a,o,s)=>{for(let c=0;c<i;c++){let l=c*2.4+t.lat*9,u=a*Math.sqrt(c/i),d=this.project(np(t,l,u),e);d.front&&Math.abs(d.x)<1.2&&Math.abs(d.y)<1.2&&r.push([(d.x+1)/2,(d.y+1)/2,Math.max(.0045,o*(1+c%3*.4)/n),s*(.55+.45*Math.abs(Math.sin(c*5.1+1)))])}};for(let e of mf)i(e,5,1.1,.07,.9);i(xf,4,2.4,.09,1);for(let e of _f)e.ghost||i(e,2,.25,.05,1);return t.forEach((e,t)=>r[t]?e.set(...r[t]):e.set(0,0,1,0)),!0}auto(){if(this.scan=G(this.g.f,W)>450,this.scan){this.goal=null,this.fov=this.long?4:12,this.held=!1;return}let e=this.sel,t=1e9;mf.forEach((n,r)=>{let i=G(this.g.f,n)+(this.best[n.id]?5e3:0);i<t&&(t=i,e=r)}),this.slew(e)}reset(){this.aim=this.goal=null,this.defocus=0,this.shut=0,this.rate=0,this.fov=this.long?4:8,this.vh=.86,this.caught=this.held1=!1,this.left=this.cap,this.photos=[],this.best={},this.sel=0,this.vel=[0,0]}get res(){return this.slant*(this.long?this.ir?.03:.024:.045)}get tight(){return this.long?.8:1.6}get cap(){return this.long?10:24}z(e){let t=this.g.f;return t.alt<9e3?Math.max(0,t.relief?.(e.lat,e.lon)??0)/1e3:0}get level(){return this.g.f.tough&&this.g.f.alt<9e3&&this.off>45}get wide(){let e=this.g.f;return(e.alt<9e3?e.over??e.alt:e.alt)/1e3*this.reach}get reach(){return this.g.f.tough&&this.g.f.alt<9e3?23:this.long?3.1:3.75}get slope(){let e=this.res*Math.min(1,this.g.f.alt/1e3/this.slant);return Math.max(0,this.off-50)*(this.ir&&this.long?.2:.6)+(this.res-e)*5}cross(){let e=this.g.f,t=mf[this.sel],n=this.aim&&this.g.pip?this.aim:G(e,t)<900?t:W,r=sp(ep(e.lat,e.lon),e.alt/1e3,n.lat,n.lon,this.z(n));return Math.atan2(r.x*Math.cos(e.hdg)+r.z*Math.sin(e.hdg),Math.max(.001,-r.y))}get blind(){if(!this.long)return!1;let e=this.cross();return(e<0?-1:1)*this.g.f.roll<1.36-Math.abs(e)||!(this.g.stores?.lens.userData.k>.9)}fit(e){this.long=e,this.ir=!1,this.photos.length||(this.left=this.cap),this.fov=Math.min(this.fov,e?4:16)}ideal(e){return this.g.f.jets?this.vh:1+.035*Math.sin(e*.13)+.02*Math.sin(e*.31+1)}slew(e){let t=mf[e];this.sel=e,this.goal=np({lat:t.lat,lon:t.lon},Math.random()*6.28,.3+Math.random()*.6),this.rate=0,this.g.audio.slew()}limit(){let e=this.g.f,t=e.alt/1e3,n=G(e,this.aim),r=this.wide;if(n>r){let n=np(e,Math.atan2(...(()=>{let n=sp(ep(e.lat,e.lon),t,this.aim.lat,this.aim.lon);return[n.x,-n.z]})()),r);this.aim={lat:n.lat,lon:n.lon},this.stop=!0}else this.stop=!1}update(e,t,n){let r=this.g.f;if(this.scan&&G(r,W)<450&&this.auto(),this.scan&&G(r,xf)<r.alt/1e3*2)this.aim={lat:xf.lat,lon:xf.lon},this.held||(this.held=!0,this.fov=2.2,this.defocus=1);else if(!this.aim||this.scan){let e=np(r,r.hdg,r.alt/1e3*.9);this.aim={lat:e.lat,lon:e.lon}}let i=ep(r.lat,r.lon),a=r.alt/1e3,o=this.z(this.aim),s=Math.max(a-o,sp(i,a,this.aim.lat,this.aim.lon,o).length()),c=s*this.fov*uf/640,l=e*(n.servo??1);if(this.shut=Math.max(0,this.shut-e),this.defocus=Math.max(0,this.defocus-l*(.9+this.defocus*2)),(n.dx||n.dy)&&(this.goal=null),this.goal&&e){let e=sp(ep(this.aim.lat,this.aim.lon),0,this.goal.lat,this.goal.lon),t=Math.hypot(e.x,e.z);if(this.rate=Math.min(this.rate+l*190,t*5.5+.15,130),t<.12)this.goal=null;else{let e=Math.min(1,this.rate*l/t);this.aim.lat+=(this.goal.lat-this.aim.lat)*e,this.aim.lon+=(this.goal.lon-this.aim.lon)*e,this.stop||(this.defocus=Math.max(this.defocus,Math.min(1.2,t*.16)))}}let u=this.ideal(t);n.vh?Math.abs(u-this.vh)<.012?this.caught=this.held1=!0:this.held1||(this.caught=!1):this.caught=this.caught&&Math.abs(u-this.vh)<.05||Math.abs(u-this.vh)<.012,n.vh||(this.held1=!1),this.vh=this.caught?u:Math.max(.6,Math.min(1.4,this.vh+n.vh*e*.12));let d=u-this.vh,f=-r.v/1e3*d,p=Math.sin(r.hdg),m=Math.cos(r.hdg),h=n.dx*c,g=-n.dy*c,_=this.level,v=_?tp(r,this.aim):r.hdg,y=Math.sin(v),b=Math.cos(v),x=g*(_?Math.min(12,s/Math.max(.05,a-o)):1),S=-f*e,C=p*S+y*x+b*h,w=m*S+b*x-y*h;this.aim.lat+=w/111.2,this.aim.lon+=C/(111.2*Math.cos(this.aim.lat*uf)),this.limit(),this.err=d,this.vel[0]+=((e?h/e:0)-this.vel[0])*.4,this.vel[1]+=((e?g/e:0)-f-this.vel[1])*.4,this.slant=s;let T=sp(i,a,this.aim.lat,this.aim.lon,o),E=this.cam;_?E.up.set(0,1,0):E.up.set(Math.sin(r.hdg),0,-Math.cos(r.hdg)),E.position.set(0,0,0),E.lookAt(T);let D=this.fov*uf*(r.jets?0:.0012);E.rotateX(Math.sin(t*31)*D),E.rotateY(Math.sin(t*27.3+2)*D),this.off=Math.acos(Math.min(1,-T.y/T.length()))/uf}echo(e){let t=new Float32Array(g2*g2);for(let n=0;n<g2*g2;n++)t[n]=e[n*4];for(let n=0;n<g2;n++)for(let r=0;r<g2;r++){let i=n*g2+r,a=t[i],o=(t[i-3]??a)+(t[i+3]??a)+(t[i-3*g2]??a)+(t[i+3*g2]??a),s=0;for(let e=0;e<4;e++)s-=Math.log(Math.random()+1e-4)*.25;let c=.82*Math.max(a*.35,a+(a-o/4)*1.1)*(.55+.45*s);a>95&&Math.random()>.988&&(c+=130),e[i*4]=Math.min(255,c+3)}}zoom(e){this.defocus=Math.min(1.6,this.defocus+Math.abs(e)*2.2),this.fov=Math.max(this.tight,Math.min(this.long?4:16,this.fov*Math.exp(e)))}project(e,t=1){let n=this.g.f,r=sp(ep(n.lat,n.lon),n.alt/1e3,e.lat,e.lon,.05+this.z(e));r.applyQuaternion(this.cam.quaternion.clone().invert());let i=Math.tan(this.fov*uf/2);return{x:r.x/-r.z/i/t,y:r.y/-r.z/i,front:r.z<0,d:r.length()}}shoot(e){if(!e&&(this.left<=0||this.blind))return null;e||(this.left--,this.shut=.16);let t=this.g,n=t.renderer,r=t.f,i=this.cam,a=this.slant*1e3*this.fov*uf/g2,o=1/60,s=this.defocus,c=this.vel[0]*1e3*o/a,l=this.vel[1]*1e3*o/a,u=i.aspect,d=i.quaternion.clone();e?t.sar.place(i,e.T,4.6,1):(i.aspect=1,i.fov=this.fov,i.updateProjectionMatrix(),i.updateMatrixWorld(!0)),t.world.prep(i,g2),t.tvSplat&&t.world.drawSplats(i,g2,g2,!0),e&&t.sar.beam(!0),n.setRenderTarget(this.rt),n.autoClear=!0,n.render(t.world.scene,i),e&&t.sar.beam(!1),t.world.unsplat(),this.m.uniforms.ir.value=!e&&this.hot(1)?1:0,this.m.uniforms.d.value.set(e?0:c/g2,e?0:l/g2),this.m.uniforms.f.value=e?.0012:Math.min(.02,s*.012+this.soft()),n.setRenderTarget(this.out),n.render(this.sc,this.oc);let f=new Uint8Array(g2*g2*4);n.readRenderTargetPixels(this.out,0,0,g2,g2,f),n.setRenderTarget(null),n.autoClear=!1,e&&(i.position.set(0,0,0),i.quaternion.copy(d),this.echo(f)),i.aspect=u,i.updateProjectionMatrix();let p=new Uint32Array(256);for(let e=0;e<f.length;e+=16)p[f[e]]++;let m=0,h=255,g=0,_=f.length/16;for(let e=0;e<256;e++)(g+=p[e])<_*.01&&(m=e),g<_*.992&&(h=e);h=Math.max(h,m+24);let v=document.createElement(`canvas`);v.width=g2,v.height=1100;let y=v.getContext(`2d`),b=y.createImageData(g2,g2);for(let e=0;e<g2;e++)for(let t=0;t<g2;t++){let n=((1023-e)*g2+t)*4,r=(e*g2+t)*4,i=t/g2-.5,a=e/g2-.5,o=Math.max(0,Math.min(1,(f[n]-m)/(h-m)));o=(o*o*(3-2*o)*.5+o*.5)*222+14,o*=1-(i*i+a*a)*.55,b.data[r]=o*1.01,b.data[r+1]=o,b.data[r+2]=o*.94,b.data[r+3]=255}y.fillStyle=`#0c0b09`,y.fillRect(0,0,g2,1100),y.putImageData(b,0,0),y.strokeStyle=`rgba(240,236,220,.55)`,y.lineWidth=1.5;for(let[e,t]of[[.25,.25],[.5,.25],[.75,.25],[.25,.5],[.5,.5],[.75,.5],[.25,.75],[.5,.75],[.75,.75]])y.beginPath(),y.moveTo(e*g2-9,t*g2),y.lineTo(e*g2+9,t*g2),y.moveTo(e*g2,t*g2-9),y.lineTo(e*g2,t*g2+9),y.stroke();let x=null,S=Math.hypot(c,l),C=Math.max(0,S-1);if(e)x={T:e.T,score:e.score,p:{x:0,y:0}};else for(let e of mf){let t=this.project(e);if(!t.front||Math.abs(t.x)>1||Math.abs(t.y)>1)continue;let n=Math.hypot(t.x,t.y),i=Math.max(5,Math.round(100-n*26-Math.min(55,C*7)-Math.min(45,Math.max(0,s-.12)*60)-Math.max(0,a-3.2)*6-Math.max(0,this.res*Math.min(1,r.alt/1e3/this.slant)-2.1)*24-this.slope));(!x||i>x.score||i===x.score&&n<x.o)&&(x={T:e,score:i,p:t,o:n})}if(x){let e=(x.p.x+1)/2*g2,t=(1-x.p.y)/2*g2;y.strokeStyle=`rgba(190,28,20,.9)`,y.lineWidth=5,y.beginPath(),y.ellipse(e,t,70,62,.3,.2,6.6),y.stroke()}let w=new Date(t.now()),T=(e,t,n)=>{let r=Math.abs(e),i=Math.floor(r);return`${i}°${String(Math.floor((r-i)*60)).padStart(2,`0`)}′${e<0?n:t}`};y.fillStyle=`#d9d2ba`,y.font=`24px "PT Mono", monospace`,y.fillText(`${e?`РЛС БО-217`:this.ir&&this.long?`ИК-217`:`АФА-217`}  КАДР ${String(e?this.photos.length+1:this.cap-this.left).padStart(3,`0`)}  ${T((e?.T??this.aim).lat,`с.ш.`,`ю.ш.`)} ${T((e?.T??this.aim).lon,`в.д.`,`з.д.`)}  Н=${(r.alt/1e3).toFixed(1)}км`,18,1056),y.fillText(`${String(w.getUTCDate()).padStart(2,`0`)}.11.84  ${w.toISOString().slice(11,19)} UTC  М=${r.M.toFixed(1)}  СОВ. СЕКРЕТНО`,18,1086);let E=document.createElement(`canvas`);E.width=E.height=512,E.getContext(`2d`).drawImage(v,0,0,g2,g2,0,0,512,512);let D={thumb:E,url:v.toDataURL(`image/jpeg`,.88),score:x?x.score:0,T:x?.T??null,blur:S,df:s,gsd:a,off:this.off,sar:!!e};return this.photos.push(D),x&&x.score>=45&&(!this.best[x.T.id]||this.best[x.T.id].score<x.score)&&(this.best[x.T.id]=D),D}},C2=(e,t,n)=>Math.max(t,Math.min(n,e)),w2=(e,t,n)=>(n=C2((n-e)/(t-e),0,1))*n*(3-2*n),T2=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }`,E2=`varying vec2 v; varying vec3 vN,vE; void main(){ v=uv; vec4 p=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vE=normalize(-p.xyz); gl_Position=projectionMatrix*p; }`,e4=3.9,t4=6,n4=class{constructor(e){this.g=e,this.sup=null,this.vap=this.punch=this.kick=this.cut=this.hush=this.plasma=this.buffet=this.trav=0,this.rip=[9,0],this.ign=null,this.fly=null,this.rate=1,this.hold=!1,this.lastM=0,this.nextCreak=0,this.u={uT:{value:0},uA:{value:0},uP:{value:0},uS:{value:0},uI:{value:0},uHot:{value:0},uL:{value:5}};let t=this.group=new z,n=e=>new Et({transparent:!0,depthWrite:!1,uniforms:this.u,...e});this.cone=new z;for(let[e,t,r,i,a]of[0,1,2,3,4,5,6].map(e=>[-1+e*.55,4.2+e*.3,16.5-e*.75,8.5-e*.35,.15])){let o=new H(new Ce(r,t,i,96,1,!0),n({side:2,vertexShader:E2,fragmentShader:`varying vec2 v; varying vec3 vN,vE; uniform float uT,uA; ${T2} void main(){ float e=smoothstep(0.,.45,v.y)*pow(max(0.,1.-v.y),.9)*1.7; float s=.25+.55*n(vec2(v.x*110.,v.y*1.5-uT*14.))+.60*n(vec2(v.x*16.,v.y*3.-uT*6.)); float r=1.-abs(dot(normalize(vN),vE)); float a=clamp(e*s*(.55+.9*r)*uA*${a.toFixed(2)},0.,.92); gl_FragColor=vec4(mix(vec3(.11,.14,.18),vec3(.19,.16,.14),v.y),a); }`}));o.rotation.x=Math.PI/2,o.scale.z=.56,o.position.z=e+i/2,this.cone.add(o)}t.add(this.cone);{let e=new Float32Array(1560),r=new Float32Array(520);for(let t=0;t<260;t++){let n=Math.random(),i=Math.random(),a=Math.random();for(let o=0;o<2;o++)e.set([n,i,a],(t*2+o)*3),r[t*2+o]=o}let i=new di;i.setAttribute(`position`,new ni(e,3)),i.setAttribute(`aE`,new ni(r,1)),this.ice=new ye(i,n({blending:2,vertexShader:`attribute float aE; varying float vA; uniform float uS,uL; void main(){ float r=5.5+34.*position.x*position.x,a=position.y*6.2832; float z=mod(position.z*190.+uS,190.)-140.; vec4 p=modelViewMatrix*vec4(cos(a)*r,sin(a)*r*.7+.5,z-aE*uL*(.5+position.x),1.); vA=(1.-aE)*smoothstep(-140.,-60.,z)*(1.-smoothstep(10.,50.,z)); gl_Position=projectionMatrix*p; }`,fragmentShader:`varying float vA; uniform float uI,uHot; void main(){ gl_FragColor=vec4(mix(vec3(.55,.68,.85),vec3(1.4,.55,.22),uHot)*vA*uI,1.); }`})),this.ice.frustumCulled=!1,t.add(this.ice)}this.fire=new H(new Ce(3.4,.25,14,96,12,!0),n({blending:2,side:2,vertexShader:`varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vP; uniform float uT,uP; ${T2} float fb(vec2 p){ return n(p)*.55+n(p*2.13+7.)*.29+n(p*4.3+3.)*.16; }
      void main(){ vec2 v=vec2(0.,vP.y/14.+.5),c=normalize(vP.xz); float w=fb(c*2.2+vec2(uT*.7,-uT*1.1)),z=v.y*2.6-uT*5.; float s=fb(c*3.4+vec2(w*1.3+z*.62,z*.78)),q=fb(c*9.+vec2(z*1.9,-z*1.4)+w); float a=(.20+1.5*pow(smoothstep(.30,.86,s),1.6)*(.55+.75*q))*smoothstep(.10,.62,v.y)*smoothstep(1.,.70,v.y)*(.88+.24*n(vec2(uT*11.,2.))); vec3 k=mix(vec3(1.35,.50,.20),vec3(.78,.30,.95),smoothstep(.25,.85,v.y+.35*(w-.5))); gl_FragColor=vec4(k*a*uP*.62,1.); }`})),this.fire.rotation.x=Math.PI/2,this.fire.position.set(0,.25,-14.6),t.add(this.fire),this.cu={uM:{value:new ii},uZ:{value:0},uC:{value:0},uCol:{value:new V(.013,.015,.019)},uB:{value:new I(0,0,-1)},uF:{value:0}},this.cloud=new H(new wt(2,2),new Et({transparent:!0,depthWrite:!1,uniforms:this.cu,vertexShader:`varying vec3 vD; uniform mat4 uM; void main(){ vec4 p=uM*vec4(position.xy,1.,1.); vD=p.xyz; gl_Position=vec4(position.xy,
#ifdef USE_REVERSED_DEPTH_BUFFER
${(.05/900-.05/3e4).toFixed(8)}
#else
${(Math.log2(901)/Math.log2(30001)*2-1).toFixed(4)}
#endif
,1.); }`,fragmentShader:`varying vec3 vD; uniform float uZ,uC,uF; uniform vec3 uCol,uB;
      float h3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float fb(vec3 p){ return n3(p)*.55+n3(p*2.1+4.)*.29+n3(p*4.4+9.)*.16; }
      float lay(vec2 a,float k,float R,float q){ float z=k*R; return mix(.48,fb(vec3(a*R*q+q*900.,(z+uZ)*q*.55)),exp(-abs(z)/(R*2.6))); }
      void main(){ vec3 d=normalize(vD); float s=max(length(d.xy),.015),k=-d.z/s; vec2 a=d.xy/s; float n=lay(a,k,14.,.11),m=lay(a,k,48.,.036),f=lay(a,k,170.,.012); float w=n*.34+m*.36+f*.30; w=smoothstep(.22,.74,w);
        float g=1.-dot(d,uB); vec3 c=uCol*(.25+1.7*w)+vec3(.50,.62,1.)*uF*(exp(-g*22.)*.26+exp(-g*3.)*.11+.018)*(.25+1.5*f*w+.5*w);
        gl_FragColor=vec4(c,clamp(uC*(1.05+(w-.5)*2.2*(1.-uC)),0.,1.)); }`})),this.cloud.material.userData.log=1,this.cloud.frustumCulled=!1,this.cloud.renderOrder=-20,this.cloud.visible=!1,t.add(this.cloud),this.sky=new z,this.bu={uB:{value:0}},this.bolts=[0,1,2,3].map(()=>{let e=[],t=[],n=(n,r,i,a,o)=>{let s=Math.hypot(i-n,a-r)||1,c=(a-r)/s*o,l=-(i-n)/s*o,u=e.length/3;e.push(n-c,r-l,0,n+c,r+l,0,i-c,a-l,0,i+c,a+l,0),t.push(u,u+1,u+2,u+1,u+3,u+2)},r=(e,t,i,a,o,s)=>{for(let c=0;c<a;c++){let c=i+(Math.random()-.5)*1.5,l=9+Math.random()*13,u=e+Math.sin(c)*l,d=t-Math.cos(c)*l;n(e,t,u,d,o),e=u,t=d,s<3&&Math.random()<.17&&r(e,t,i+(Math.random()<.5?-1:1)*(.5+Math.random()*.5),5+Math.random()*a*.4|0,o*.5,s+1),o*=.985}};r(0,260,(Math.random()-.5)*.5,38,1.5,0);let i=new di;i.setAttribute(`position`,new B(e,3)),i.setIndex(t);let a=new H(i,new Et({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:this.bu,vertexShader:`void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float uB; void main(){ gl_FragColor=vec4(vec3(.72,.82,1.)*uB,1.); }`}));return a.frustumCulled=!1,a.visible=!1,a.renderOrder=-19,this.sky.add(a),a}),this.F=0,this.strokes=[],this.nextBolt=0,this.deep=!1,this.cl0=0,this.cab=0,this.qa=new en,this.va=new I;{let e=document.createElement(`canvas`);e.width=e.height=64;let n=e.getContext(`2d`),r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`#fff`),r.addColorStop(.12,`rgba(255,225,190,.8)`),r.addColorStop(.4,`rgba(255,150,80,.12)`),r.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=r,n.fillRect(0,0,64,64),this.dot=new mt(new vt({map:new yr(e),blending:2,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1})),this.dot.visible=!1,t.add(this.dot)}}ignite(){this.ign||(this.ign={t:0},this.g.say(`scram`))}boron(){let e=this.g;this.hit(.4),e.shake=1.4,e.audio.jolt(.8),e.audio.ignite()}hit(e){this.punch=Math.max(this.punch,e),this.kick=Math.max(this.kick,e),this.rip=[0,.9*e]}flyby(){let e=this.g,t=e.f;if(this.fly)return e.setView(this.fly.prev);if(t.v<45)return e.audio.deny();let n=this.dir(new I),r=t.alt,i=r<400,a=i?C2(t.v*3,170,9e3):C2(r*1.1,t.v*4,t.v*8),o=Math.random()<.5?-1:1,s=new I(n.x,0,n.z).normalize().multiplyScalar(a).add(new I(Math.cos(t.hdg),0,Math.sin(t.hdg)).multiplyScalar(o*(i?30:30+r*.34)));s.y=1.8-r;let c=this.fly={prev:e.view===`chase`?`chase`:`cockpit`,rel:s,d:n,low:i,t:0,z:+!!i,passed:0,boomed:!1,at:np(t,t.hdg,a/1e3)};c.wood=!i&&!e.kam&&c.at.lat<69&&e.nav.land0(c.at),e.warp=1,e.pip=!1,e.setView(`fly`),this.fly=c}dir(e){let t=this.g.f,n=Math.cos(t.gam);return e.set(Math.sin(t.hdg)*n,Math.sin(t.gam),-Math.cos(t.hdg)*n)}pre(e,t){let n=this.g,r=n.f,i=r.M,a=i>this.lastM;if(!t||n.dead){this.cut=0,this.rate=1,this.hold=!1,this.ign=null,n.dead&&(this.fly=null);return}this.fly&&n.view!==`fly`&&(this.fly=null,this.wake&&(this.wake.visible=!1),this.firs&&(this.firs.visible=!1)),this.sup===null&&(this.sup=i>1),!this.sup&&i>=1&&!r.ground&&(this.sup=!0,this.at1=n.t,this.hit(.26),n.shake=Math.max(n.shake||0,1.7),n.flash=Math.max(n.flash||0,.25),n.audio.boom(),setTimeout(()=>n.audio.creak(),900),setTimeout(()=>n.audio.creak(),1900)),i<.94&&(this.sup=!1);let o=!r.ground&&!this.sup&&i>.93&&a;if(this.buffet=o?w2(.93,.995,i):Math.max(0,this.buffet-e*2.5),this.vap=o?w2(.935,.998,i)*(.8+.2*Math.sin(n.t*23)*Math.sin(n.t*9)):Math.max(0,this.vap-e*1.3),this.ign){let t=this.ign,i=t.t;t.t+=e;let a=e=>i<e&&t.t>=e;a(e4)&&(r.mode=2,r.unstart=2.1,n.power=0,n.audio.clunk());for(let e of[4.35,5.25])a(e)&&n.audio.heart();a(t4)&&(n.power=1,this.hit(1),n.shake=2.3,n.flash=.18,n.audio.jolt(1),n.audio.ignite()),a(7.7)&&n.audio.clunk(),a(11)&&(this.ign=null,this.told||(this.told=1,n.msg(`<kbd>X</kbd> flyby camera`,6))),this.cut=this.ign&&t.t>e4&&t.t<t4?1:0}else this.cut=0;if(this.hold=o||!!n.sam?.on||!!this.ign||!!this.fly||this.sup&&n.t-(this.at1??-99)<3,this.hold&&(this.held||(this.warp0=n.warp),n.warp=1),!this.hold&&this.held&&r.ap&&this.warp0>n.warp&&(n.warp=this.warp0),this.held=this.hold,this.rate=1,this.fly){let e=this.fly.rel.length();this.rate=1+(Math.min(1,330/r.v)-1)*(1-w2(130,700,e))}this.lastM=i}post(e,t,n,r,i){let a=this.g,o=a.f,s=this.u,c=o.M,l=n&&!o.ground;s.uT.value=a.t%600,this.punch*=Math.exp(-e*1.5),this.kick*=Math.exp(-e*.55),this.rip[1]>.002?(this.rip[0]+=e*1.5,this.rip[1]*=Math.exp(-e*2.6)):this.rip[1]=0,this.hush=l&&this.sup&&r?.45+.3*w2(6,10,c)-.4*this.kick:0,this.vib=l?this.buffet*1.5+(a.cloud||0)*1.1+(o.H?.vib??0)*(.35+.65*w2(8e3,45e3,o.q))*(o.up?w2(2e3,3e4,o.q)*3:1)+o.buzz*2.2+1.2*w2(2,5,Math.abs(o.n))*(o.mode===1?.3:1):0,this.plasma=l?Math.max(this.kick*(o.mode===2?1.1:0),w2(.62,1,o.heat)*.5):0,this.cone.visible=this.vap>.01,s.uA.value=this.vap*1.5,this.fire.visible=r&&this.plasma>.01;{let e=Math.max(0,Math.min(1,(this.g.world.sunLocal.y+.16)/.3));s.uP.value=this.plasma*(.62+1.6*e)}this.trav=(this.trav+t/Math.max(1,a.warp)*Math.min(o.v*.55,560))%190,s.uS.value=this.trav,s.uL.value=1.5+Math.min(o.v,3e3)*.0034,s.uHot.value=Math.min(1,this.plasma*1.6);let u=c>=1?0:(1-w2(.92,1,c))*(l&&a.cloud>.02?.2*a.cloud*(1+this.F*3):l&&i?.1*w2(150,500,o.v)*(1-.55*w2(2e4,34e3,o.alt))+this.kick*.25:0);this.ice.visible=u>.004&&a.view!==`fly`,s.uI.value=u,r&&l&&this.sup&&a.t>this.nextCreak&&(this.nextCreak&&a.audio.creak(.26),this.nextCreak=a.t+35+Math.random()*45);let d=a.post.u;d.uHaze.value=this.fly?this.haze||0:.35*(this.g.secret?.glass?.z||0),d.uPunch.value=r?0:this.punch*.3,d.uRip.value.set(this.rip[0],r?0:this.rip[1]),d.uCA.value=r?0:.0012,d.uCrisp.value=+!!r,this.fly||(this.dot.visible=!1)}strike(e,t,n,r,i){let a=this.g,o=a.t;this.strokes=[[o,r]];let s=o;for(let e=0,t=1+Math.random()*2|0;e<t;e++)s+=.08+Math.random()*.16,this.strokes.push([s,r*(.15+Math.random()*.25)]);let c=a.f.hdg+t,l=Math.cos(n);this.bdir=new I(Math.sin(c)*l,Math.sin(n),-Math.cos(c)*l);for(let e of this.bolts)e.visible=!1;if(this.bolt=null,i){let t=this.bolt=this.bolts[Math.random()*4|0];t.position.copy(this.bdir).multiplyScalar(e),t.scale.x=Math.random()<.5?-1:1,t.visible=!0}setTimeout(()=>a.audio.thunder(C2(260/e,.25,1)),Math.min(2200,e/340*1e3))}storm(e,t,n,r,i,a,o){let s=this.g,c=s.f,l=s.cloud||0,u=this.cu,d=s.t,f=Math.random;if(this.cloud.visible=l>.001,this.sky.position.copy(r.position),l>.001?(u.uZ.value+=c.v*t,u.uC.value=l,u.uM.value.makeRotationFromQuaternion(this.qa.copy(r.quaternion).invert().multiply(n.quaternion)).multiply(n.projectionMatrixInverse)):u.uZ.value=0,i&&l>.4&&d>this.nextBolt){let e=!this.deep&&a&&c.alt>2380&&c.gam>0;if(e)this.deep=!0,this.strike(260,(f()<.5?-1:1)*.2,.1,1.9,!0),s.shake=Math.max(s.shake||0,1.3),s.audio.creak();else{let e=f()<.7;this.strike(420+f()*500,e?(f()-.5)*.9:(f()-.5)*5,(f()-.3)*.4,.55+f()*.6,f()<.7)}this.nextBolt=d+(e?2:.7+f()*1.9)}let p=0;for(let[e,t]of this.strokes)d>=e&&(p+=t*Math.exp(-(d-e)*13));this.F=p<.004?0:p,this.cab=this.F*w2(.05,.5,l),u.uF.value=this.F,this.bdir&&u.uB.value.copy(this.bdir).applyQuaternion(this.qa.copy(r.quaternion).invert()),this.bu.uB.value=this.F*15*w2(.1,.5,l),this.bolt&&(this.bolt.visible=this.F>.01&&l>.1,this.bolt.position.addScaledVector(this.dir(this.va),-c.v*t),this.bolt.rotation.y=Math.atan2(-this.bolt.position.x,-this.bolt.position.z)),i&&a&&c.gam>0&&this.cl0>=.12&&l<.12&&(this.hit(.2),s.audio.whoosh(.6)),this.cl0=l;let m=s.world.u.uBolt.value;if(m.w*=Math.exp(-e*9),i&&a&&l<.3&&c.alt<26e3&&s.nearBase?.()&&d>(this.nextFar||0)){let e=f()<.55&&this.nextFar;if(!e){let e=c.hdg+(f()-.5)*2.2,t=9+f()*f()*70;m.x=Math.sin(e)*t,m.y=-Math.cos(e)*t,m.z=4+f()*7}m.w=(.5+f()*.9)*(.1+.55*w2(3500,14e3,c.alt)),this.nextFar=d+(e?.09+f()*.15:.5+f()*1.8)}}fov(){return 6*w2(1,10,this.g.f.M)*!this.g.f.ground+this.punch*17-this.cut*5}shoot(e,t,n,r){let i=this.g,a=i.f,o=this.fly;if(!o)return 48;o.t+=n,o.rel.addScaledVector(this.dir(o.d),-a.v*r);let s=o.rel.length(),c=a.M>1;!o.passed&&o.rel.dot(o.d)<0&&(o.passed=i.t,o.wait=C2(s/340,1.15,5.2),c||(o.boomed=!0),o.low&&(this.punch=Math.max(this.punch,.35)));let l=o.passed?i.t-o.passed:0;o.passed&&!o.boomed&&l>o.wait&&(o.boomed=i.t,i.audio.boom(),i.shake=1.5,this.rip=[0,.8]);let u=o.t,d=1-w2(2.2,3.6,l),f=o.low?1:w2(2.7,3.05,u)*d,p=o.z=o.low?1:w2(4.15,4.5,u)*d,m=Math.log,h=(e,t,n)=>(e+(t-e)*f)*(1-p)+n*p,g=Math.exp(h(m(Math.min(s,24e3)),m(Math.min(s,5200)),m(Math.min(s,1500)))),_=C2(Math.atan(46/g)*114.6,1.7,54),v=u>4.5?Math.exp(-(u-4.5)*2.1):1,y=o.low?Math.max(5.7,_):Math.exp(h(m(66),m(8.5),m(Math.atan(46/g)*114.6*(1-.36*v*Math.cos(Math.max(0,u-4.5)*5.2)))));if(!o.low)for(let[e,t]of[[1,2.75],[2,4.2]])u>t&&(o.cut||0)<e&&(o.cut=e,this.punch=Math.max(this.punch,.7));let b=o.low?0:f*d*(p<1?.3:.34*v),x=y/57.3,S=b*x*(Math.sin(u*5.1)+.5*Math.sin(u*11.3+1)),C=b*x*(Math.cos(u*4.3)+.5*Math.sin(u*9.1)),w=o.low?0:x*f*(.004+.016*b);this.haze=o.low?0:f*d;let T=y/50,E=(i.shake||0)*.25*T+(o.passed?0:8e-6*g*!!o.low),D=.0035*T+4e-4;e.position.copy(o.rel).multiplyScalar(g/s).add(t),e.up.set(0,1,0),e.lookAt(t),e.rotateX(S+(Math.random()-.5)*w-(o.wood?.34:.24)*(1-f)*!o.low+Math.sin(i.t*1.3)*D+(Math.random()-.5)*E*.05),e.rotateY(C+(Math.random()-.5)*w+Math.sin(i.t*.9)*D+(Math.random()-.5)*E*.05);let O=o.low?0:1-w2(.55,.95,p);return this.dot.visible=o.low?s>260:O>0,this.dot.scale.setScalar(o.low?s*Math.tan(C2(Math.atan(46/s)*2,.1,.95)/2)*.22*w2(260,1500,s):g*(.011*(1-f)+.005*f)*O),this.trail(O*w2(2,7,a.M),g,1-.72*f),this.wood(e,!!o.wood&&f<.5),this.vol=c?o.boomed?Math.exp(-(i.t-o.boomed)/1.8):0:1/(1+s/160),o.passed&&(o.boomed===!0?l>3.2:o.boomed&&i.t-o.boomed>3.2)&&i.setView(o.prev),y}wood(e,t){if(!this.firs){if(!t)return;let e=[],n=(...t)=>e.push(...t);for(let e=0;e<46;e++){let t=e/46*6.2832+Math.random()*.12,r=24+Math.random()*26,i=15+Math.random()*15,a=Math.sin(t)*r,o=Math.cos(t)*r,s=i*(.13+Math.random()*.04);for(let e=0;e<17;e++){let t=e/17,r=i*(.06+.94*t),c=i*(.06+.94*Math.min(1,t+2.3/17)),l=s*(1-t)**.8+.1;for(let t=0;t<9;t++){let i=t/9*6.2832+e*1.3,s=l*(.72+Math.random()*.5),u=i+.42,d=i-.42;n(a,c,o,a+Math.cos(u)*s*.55,r+.5,o+Math.sin(u)*s*.55,a+Math.cos(i)*s,r-.5*Math.random(),o+Math.sin(i)*s,a,c,o,a+Math.cos(i)*s,r-.4,o+Math.sin(i)*s,a+Math.cos(d)*s*.55,r+.5,o+Math.sin(d)*s*.55)}}}let r=new di;r.setAttribute(`position`,new ni(new Float32Array(e),3)),this.firs=new H(r,new Sn({side:2,fog:!1})),this.firs.frustumCulled=!1,this.g.near.add(this.firs)}if(this.firs.visible=t,!t)return;let n=C2((this.g.world.sunLocal.y+.1)/.4,0,1);this.firs.material.color.setRGB(.004+.022*n,.005+.03*n,.007+.026*n),this.firs.position.copy(e.position),this.firs.position.y-=1.7}trail(e,t,n=1){if(!this.wake){if(!e)return;this.wake=new H(new wt(1,1,1,24).translate(0,-.5,0),new Et({transparent:!0,depthWrite:!1,depthTest:!1,side:2,blending:2,uniforms:{uK:{value:0},uW:{value:1},uL:{value:1}},vertexShader:`varying vec2 v; uniform float uW,uL; void main(){ v=vec2(position.x*2.,-position.y); vec4 a=modelViewMatrix*vec4(0.,0.,-position.y*uL,1.),b=modelViewMatrix*vec4(0.,0.,-position.y*uL+1.,1.); vec2 t=normalize(b.xy/-b.z-a.xy/-a.z+1e-9); a.xy+=vec2(-t.y,t.x)*position.x*uW; gl_Position=projectionMatrix*a; }`,fragmentShader:`varying vec2 v; uniform float uK; void main(){ float e=1.-v.x*v.x; vec3 c=mix(vec3(3.4,1.9,.95),vec3(.9,.22,.12),smoothstep(0.,.5,v.y)); gl_FragColor=vec4(c*e*e*pow(max(0.,1.-v.y),2.2)*uK,1.); }`})),this.wake.frustumCulled=!1,this.group.add(this.wake)}this.wake.visible=e>.01;let r=this.wake.material.uniforms;r.uK.value=e,r.uL.value=t*.2*n,r.uW.value=t*.0021*n}},r4=(e,t,n)=>Math.max(t,Math.min(n,e)),i4=(e,t,n)=>(n=r4((n-e)/(t-e),0,1))*n*(3-2*n),a4=110,o4=.24,s4=25,c4=28.2,l4=31.5,u4=class{constructor(e){this.g=e,this.on=!1,this.n=0,this.lock=0,this.wait=0;let t=this.root=new z;t.visible=!1,e.near.add(t);let n=e=>new Sn({fog:!1,...e}),r=this.body=new z;this.skin=n({color:`#777`});let i=new H(new Ce(.21,.21,4.6,14),this.skin),a=new H(new or(.21,1.1,14),this.skin);i.rotation.x=a.rotation.x=Math.PI/2,a.position.z=2.85,r.add(i,a);for(let e=0;e<4;e++){let t=new H(new gn(1.5,.03,.7),this.skin);t.rotation.z=e*Math.PI/4,t.position.z=-1.9,r.add(t)}t.add(r);let o=()=>new mt(new vt({map:e.fx.dot.material.map,blending:2,depthWrite:!1,transparent:!0,fog:!1}));this.glow=o(),this.blast=o(),t.add(this.glow,this.blast);let s=new di;this.pos=new Float32Array(660),this.dat=new Float32Array(440);let c=[];for(let e=0;e<109;e++){let t=e*2;c.push(t,t+1,t+2,t+1,t+3,t+2)}s.setAttribute(`position`,new ni(this.pos,3)),s.setAttribute(`aD`,new ni(this.dat,2)),s.setIndex(c),this.trail=new H(s,new Et({transparent:!0,depthWrite:!1,side:2,uniforms:{uL:{value:0},uE:{value:1}},vertexShader:`attribute vec2 aD; varying vec2 v; void main(){ v=aD; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform float uL,uE; void main(){ float e=1.-v.x*v.x; float hot=exp(-v.y*5.)*uE; vec3 c=vec3(.93,.95,1.)*uL+vec3(2.6,1.15,.4)*hot; gl_FragColor=vec4(c,e*smoothstep(0.,.02,v.y+.02)*exp(-v.y*.16)*.75); }`})),this.trail.frustumCulled=!1,t.add(this.trail),t.traverse(e=>e.layers.enable(4)),this.p=new I,this.a=new I,this.b=new I,this.c=new I,this.world=new I,this.d=99}launch(e=!1){this.g.warp=1;let t=this.g,n=t.f.alt/1e3-(e?22:0);this.jet=e,this.fooled=!1,this.roll0=t.f.roll,this.on=!0,this.n++,this.turn=0,this.verdict=null,this.hdg0=t.f.hdg,t.mapOpen?.is()&&t.mapOpen(!1),this.t=0,this.cutDone=!1,this.said=!1,this.near=.11,this.beep=0,this.keys=[[0,7,-n,-58],[6,6,-n*.78,-42],[12,3.6,-n*.4,-22],[16,1.3,-4.5,-7.5],[19,.16,-.9,-.6],[20.5,-.03,-.24,.42],[23.5,-.026,-.004,.11],[26,-.09,-.03,.75],[29,0,-.5,4],[32,0,-1.6,9.5]],t.say(this.n>1?`sam3`:`sam1`),t.audio.alarm()}watch(e,t,n){let r=this.g;this.lock=r4(this.lock+(t||-.016666666666666666)*e,0,1),this.wait=Math.max(0,this.wait-e),this.lock>.6&&t&&!this.warned&&(this.warned=!0,r.say(`lock`),r.audio.alarm()),this.lock<.3&&(this.warned=!1),this.lock>=1&&t&&!this.on&&!this.wait&&n&&!r.secret.lost&&(this.wait=44,this.launch())}judge(e){let t=this.g.f,n=r4((t.M-5)/4.5,0,1)*(t.thr>.5?1:.6),r=this.jet?.25+Math.min(.75,this.turn):.45*n+Math.min(.75,this.turn)+(e?0:.5)+(this.n<2?.1:-.05*Math.min(4,this.n-2))+(t.sprint&&t.over!==null&&t.over<1e3?.3:0);this.fooled?(this.verdict=`miss`,this.near=.21,this.keys[6]=[23.5,-.026,.06,.21]):(this.verdict=r<.5?`hit`:r<.68?`near`:`miss`,this.near=r<.5?0:.05+.16*r4((r-.5)/.5,0,1),this.keys[6]=r<.5?[23.5,0,0,.004]:[23.5,-.026,-.004,this.near])}at(e,t){let n=this.keys;e=r4(e,0,32);let r=0;for(;r<n.length-2&&e>n[r+1][0];)r++;let i=n[r],a=n[r+1],o=n[r-1]||i,s=n[r+2]||a,c=a[0]-i[0],l=(e-i[0])/c,u=[];for(let e=1;e<4;e++){let t=(a[e]-o[e])/(a[0]-o[0]),n=(s[e]-i[e])/(s[0]-i[0]),r=l*l,d=r*l;u.push((2*d-3*r+1)*i[e]+(d-2*r+l)*c*t+(3*r-2*d)*a[e]+(d-r)*c*n)}return t.set(...u)}fit(e){let t=e.length(),n=t>s4?s4/t:1;return e.multiplyScalar(n*1e3),n}update(e,t,n,r){let i=this.g,a=i.f;if(!this.on)return;if(i.dead||![`cruise`,`egress`].includes(i.phase)){this.stop();return}let o=this.t+=e,s=this.root;s.visible=!0,s.position.copy(t),s.rotation.set(0,-a.hdg,0),s.updateMatrixWorld(!0),o<20?this.turn=Math.max(this.turn,this.jet?Math.abs(a.roll-this.roll0)*.9:Math.abs(rp(a.hdg-this.hdg0))*a.v/3e3/.11):this.verdict||this.judge(i.radar);let c=this.at(o,this.p),l=a.v/1e3;this.d=c.length();let u=this.fit(c),d=this.d*u*1e3;this.at(o+.05,this.a),this.at(o-.05,this.b),this.a.sub(this.b).multiplyScalar(10),this.a.z-=l;let f=o<c4,p=o>l4;this.body.visible=!p&&d<6e3,this.body.scale.setScalar(1.5),this.body.position.copy(c),this.c.copy(c).add(this.a.normalize()).applyMatrix4(s.matrixWorld),this.body.lookAt(this.c),o>c4&&this.body.rotateX(Math.sin((o-c4)*3)*.7*(o-c4)),this.skin.color.setScalar(.03+r*.55);let m=.85+.3*Math.random();this.glow.visible=f,this.glow.position.copy(c).addScaledVector(this.a,-4.2),this.glow.scale.setScalar(Math.max(15,d*(.012+.05*Math.exp(-o*.9)))*m),this.glow.material.color.setRGB(5,3.2,1.7);let h=p?o-l4:-1;this.blast.visible=h>=0,h>=0&&(this.blast.position.copy(c),this.blast.scale.setScalar(d*(.05+.1*h)),this.blast.material.color.setRGB(9,5,2.4).multiplyScalar(Math.exp(-h*3)));let g=this.b.copy(n.position).sub(t).applyAxisAngle(new I(0,1,0),a.hdg),_=[],v=Math.min(o,c4);for(let e=0;e<a4;e++){let t=Math.max(0,v-e*o4),n=this.at(t,new I);n.z+=l*(o-t);let r=this.fit(n);_.push([n,o-t,r])}let y=new I,b=new I;for(let e=0;e<a4;e++){let[t,n,r]=_[e];y.subVectors(_[Math.max(0,e-1)][0],_[Math.min(109,e+1)][0]),b.subVectors(t,g);let i=b.length();y.cross(b),y.lengthSq()<1e-6&&y.set(0,1,0),y.normalize().multiplyScalar(Math.max((.6+Math.min(n,14)*17)*r,i*.0011));for(let r=0;r<2;r++){let i=e*6+r*3,a=r?1:-1;this.pos[i]=t.x+y.x*a,this.pos[i+1]=t.y+y.y*a,this.pos[i+2]=t.z+y.z*a,this.dat[e*4+r*2]=a,this.dat[e*4+r*2+1]=n}}let x=this.trail.geometry.attributes;if(x.position.needsUpdate=x.aD.needsUpdate=!0,this.trail.material.uniforms.uL.value=.012+r*.75,this.trail.material.uniforms.uE.value=+!!f,this.world.copy(c).applyMatrix4(s.matrixWorld),f&&o>this.beep&&(this.beep=o+r4(this.d/40,.11,.7),i.secret.deaf||i.audio.seek(this.d<3)),o>19.1&&!this.cutDone&&(this.cutDone=!0,i.view===`cockpit`||i.view===`chase`)&&(this.prev=i.view,i.setView(`sam`)),o-e<23.4&&o>=23.4&&this.verdict===`hit`){let e=i.secret.over();e||(a.crashed=this.jet?`fighter`:`missile`),i.flash=4,i.shake=3,i.audio.blast(),i.audio.jolt(1),e&&(this.stop(),i.setView(`cockpit`),i.secret.wound(`missile`))}else o-e<23.5&&o>=23.5&&this.verdict===`near`&&(a.fuel=Math.max(0,a.fuel-7),i.shake=2,i.flash=.5,i.audio.blast(),i.audio.creak()),o>25.6&&!this.said&&(this.said=!0,this.verdict===`miss`&&i.say(`sam2`)),o-e<l4&&o>=l4&&i.audio.whoosh(.5),o>32.4&&i.view===`sam`&&i.setView(this.prev),o>33.7&&this.stop()}stop(){this.on=!1,this.root.visible=!1,this.g.view===`sam`&&this.g.setView(this.prev)}shoot(e,t){let n=this.g,r=n.f,i=this.t,a=i4(17,31,i),o=new I(0,1,0),s=(n.shake||0)*.15+.02+.07*i4(20.5,23.5,i)*(1-i4(24,26,i));return e.position.set(-15.5+a*5,4.6+a*1.6,-31+a*4).applyAxisAngle(o,-r.hdg).add(t),e.position.x+=(Math.random()-.5)*s,e.position.y+=(Math.random()-.5)*s,e.up.set(0,1,0),e.lookAt(new I(5.5-a*3,-1.5,42).applyAxisAngle(o,-r.hdg).add(t)),46-16*i4(24,31,i)}},d4=(e,t,n)=>Math.max(t,Math.min(n,e)),f4=(e,t,n)=>(n=d4((n-e)/(t-e),0,1))*n*(3-2*n),p4=(e,t,n)=>new I(e,t,n),m4=7e3,h4=226,g4=p4(16.5,.52,4.1),_4=p4(16.5,-2.5,25),v4=30,y4=8,b4=100,x4=p4(0,1.46,-19.5),S4=[[p4(16.5,5.5,14),[1,.84,.62],26],[p4(9,-5,8),[.8,.9,1],16],[p4(0,4.6,17),[1,.92,.8],30],[p4(0,12,34),[1,.92,.8],26],[p4(5,-7,-4),[1,.8,.55],14],[p4(6,8,-2),[.7,.84,1],24],[p4(-6,8,-2),[.7,.84,1],16],[p4(5,1,-26),[1,.86,.66],12]],C4=e=>(e.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 glo; varying vec3 vGlo;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vGlo=glo;`),e.fragmentShader=`varying vec3 vGlo;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vGlo;`)},e.customProgramCacheKey=()=>`tankerlit`,e);function w4(e,t,n,r=!0){let i=[],a=[],o=[];e.forEach(([n,r,s,c],l)=>{for(let u=0;u<=t;u++){let d=u/t*6.28319;if(i.push(Math.sin(d)*r,c+Math.cos(d)*s,n),a.push(u/t,1-(n-e[0][0])/(e.at(-1)[0]-e[0][0])),u<t&&l<e.length-1){let e=l*(t+1)+u;o.push(e,e+1,e+t+1,e+1,e+t+2,e+t+1)}}});let s=new di;return s.setAttribute(`position`,new B(i,3)),s.setAttribute(`uv`,new B(a,2)),s.setIndex(o),s.computeVertexNormals(),new H(s,n)}function T4(e,t){let n=[0,.015,.06,.16,.35,.6,1],r=[0,.35,.68,.95,1,.66,.04],i=[],a=[],o=[];e.forEach(([t,s,c,l],u)=>{for(let d=0;d<14;d++){let f=d<7,p=f?d:13-d,m=r[p]*c/2*(f?1:-.7);if(i.push(t[0]+(l===`x`?m:0),t[1]+(l===`y`?m:0),t[2]+n[p]*s),a.push(n[p],u/(e.length-1)),u<e.length-1){let e=u*14+d,t=u*14+(d+1)%14;o.push(e,t,e+14,t,t+14,e+14)}}});let s=new di;return s.setAttribute(`position`,new B(i,3)),s.setAttribute(`uv`,new B(a,2)),s.setIndex(o),s.computeVertexNormals(),new H(s,t)}function E4(){let e=new z,t=C4(w(`#868d8d`,.46,.35,{side:2,envMapIntensity:.6})),n=C4(w(`#3b4042`,.6,.4)),r=C4(w(`#8b9091`,.3,.8,{side:2})),i=C4(w(`#0c0d0e`,.8)),a=w(`#0a0f12`,.1,.4,{emissive:`#ffb070`,emissiveIntensity:.035}),o=C4(w(`#c9c9c9`,.46,.35,{side:2,envMapIntensity:.6,map:g(2048,2048,(e,t,n)=>{e.fillStyle=`#a3a9a8`,e.fillRect(0,0,t,n),e.fillStyle=`#c3c7c4`,e.fillRect(0,0,t*.2,n),e.fillRect(t*.8,0,t*.2,n),k(e,t,n,40,.16,`50,54,56`,300),e.strokeStyle=`rgba(30,34,36,.30)`,e.lineWidth=1.6;for(let r=0;r<34;r++)e.beginPath(),e.moveTo(0,r*n/34),e.lineTo(t,r*n/34),e.stroke();for(let r=0;r<22;r++)e.beginPath(),e.moveTo(r*t/22,0),e.lineTo(r*t/22,n),e.stroke();_(e,t,n,3e4,.1);for(let r of[.25,.75]){e.save(),e.translate(t*r,n*.42),e.rotate(r<.5?-Math.PI/2:Math.PI/2),e.scale(1,.36),e.fillStyle=`#23272a`,e.font=`700 74px "Russo One"`,e.textAlign=`center`,e.fillText(`СССР-78217`,0,30),e.restore();for(let i=0;i<5;i++)e.fillStyle=`#0b0d0e`,e.beginPath(),e.ellipse(t*(r<.5?.22:.78),n*(.28+i*.075),7,8,0,0,7),e.fill()}})}));e.add(w4([[-21.2,.05,.05,-.55],[-21,.75,.72,-.52],[-20.3,1.28,1.3,-.42],[-19,1.78,1.85,-.24],[-17,2.2,2.28,-.06],[-14,2.4,2.4,0],[9.5,2.4,2.4,0],[13,2.28,2.15,.28],[17,1.85,1.66,.85],[21,1.32,1.18,1.4],[23.8,1,.92,1.66],[24.6,.72,.66,1.68],[24.7,.03,.03,1.68]],40,o));for(let t of[-1,1])for(let n=0;n<4;n++)F(.62,.5,.05,a,t*(.38+n*.56),1.42-n*n*.055,-18.72+n*n*.22,e).rotation.set(-.62,-t*(.16+n*.36),0,`YXZ`);for(let t of[-1,0,1])for(let n of[-1,-.5]){let r=F(.62,.42,.05,a,t*.68,n-.12,-20.56+Math.abs(t)*.3,e);r.rotation.y=-t*.62}for(let t of[-1,0,1])F(.52,.55,.06,a,t*.56,1.95,24.18-Math.abs(t)*.16,e).rotation.y=t*.5;P(.34,.42,.8,n,0,1.2,24.9,e,18).rotation.x=Math.PI/2,e.add(w4([[-8,.1,.1,2.2],[-6,1.7,.55,2.25],[0,2,.72,2.35],[5,1.8,.6,2.3],[9,.1,.1,2.1]],24,t));for(let a of[-1,1]){let o=w4([[-6,.05,.05,-1.9],[-4.5,.8,.7,-1.9],[3.5,.95,.85,-1.9],[7,.05,.05,-1.75]],20,t);o.position.x=a*2.1,e.add(o);let s=e=>-5.6+e*.52,c=e=>2.45-e*.052,l=e=>e<9?9.4-e*.43:5.53-(e-9)*.165;e.add(T4([0,9,17,25.25].map(e=>[[a*e,c(e),s(e)],l(e),l(e)*.115,`y`]),t));for(let n of[4.6,9.4,13.4,20]){let r=w4([[0,.02,.02,0],[.8,.2,.3,0],[2.4,.02,.02,.05]],10,t);r.position.set(a*n,c(n)-.35,s(n)+l(n)-1.5),e.add(r)}for(let t=0;t<4;t++)F(3.3,.02,.05,n,a*(4+t*5),c(4+t*5)-.2,s(4+t*5)+l(4+t*5)*.74,e).rotation.y=-a*.12;for(let i of[6.35,10.6]){let o=c(i)-1.95,l=s(i)-2.6,u=w4([[0,.84,.84,0],[-.12,.92,.92,0],[.15,1.03,1.03,0],[1.6,1.12,1.12,0],[4.2,1,1,0],[6.1,.7,.7,0]],28,t);u.position.set(a*i,o,l),e.add(u);let d=w4([[0,.84,.84,0],[.9,.78,.78,0]],28,n);d.position.copy(u.position),e.add(d);let f=new H(new nr(.8,28),n);f.position.set(a*i,o,l+.85),f.rotation.y=Math.PI,e.add(f);let p=new H(new or(.24,.5,16),r);p.rotation.x=-Math.PI/2,p.position.set(a*i,o,l+.6),e.add(p);let m=P(.66,.5,.8,r,a*i,o,l+6.3,e,24);m.rotation.x=-Math.PI/2;let h=new H(new nr(.48,24),new Sn({color:new V(.1,.024,.005)}));h.position.set(a*i,o,l+6.72),e.add(h);let g=T4([[[a*i,o+.9,l+1.6],4.4,.32,`x`],[[a*i,c(i)-.1,l+3.4],5,.32,`x`]],t);e.add(g)}{let n=16.5,o=w4([[-2.4,.05,.05,0],[-2.1,.24,.24,0],[-1.2,.42,.42,0],[2.4,.43,.43,0],[3.8,.3,.3,0],[4.05,.24,.24,0]],22,t);o.position.set(a*n,g4.y,0),e.add(o);let s=T4([[[a*n,g4.y+.3,-.8],2.6,.16,`x`],[[a*n,c(n)-.1,.4],3,.18,`x`]],t);e.add(s);for(let t=0;t<4;t++){let i=F(.5,.07,.012,r,a*n,g4.y,-2.25,e);i.rotation.z=t*Math.PI/4}P(.17,.2,.3,i,a*n,g4.y,4,e,18).rotation.x=Math.PI/2}let u=new H(new nr(1.2,5,Math.PI/2),new Sn({transparent:!0,color:`#5a5a5a`,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,map:g(256,256,e=>{e.clearRect(0,0,256,256),M(e,128,128,112,`#a3161a`,`#d8d4c8`)})}));u.geometry=new wt(2.4,2.4),u.rotation.x=Math.PI/2,u.position.set(a*19,c(19)-.27,s(19)+1.6),e.add(u);let d=u.clone();d.rotation.set(0,a*Math.PI/2,0),d.position.set(a*.36,6.6,20.4),e.add(d)}e.add(T4([[[0,1.6,12.2],10.6,.7,`x`],[[0,3.4,14.6],7.8,.62,`x`],[[0,9.3,18.6],5.6,.5,`x`]],t)),e.add(w4([[17.6,.05,.05,9.3],[18.4,.3,.34,9.3],[22.5,.34,.36,9.3],[24.8,.05,.05,9.3]],14,t));for(let n of[-1,1])e.add(T4([[[0,9.35,18.6],5.2,.5,`y`],[[n*8.7,9.2,22.4],2.3,.22,`y`]],t));C(e);let s=p4(),c=p4(),l=p4();return e.traverse(e=>{if(!e.isMesh||!e.material.onBeforeCompile||!e.material.isMeshStandardMaterial)return;e.castShadow=e.receiveShadow=!1;let t=e.geometry.attributes,n=new Float32Array(t.position.count*3);for(let e=0;e<t.position.count;e++){s.fromBufferAttribute(t.position,e),c.fromBufferAttribute(t.normal,e);for(let[t,r,i]of S4){l.copy(t).sub(s);let a=l.lengthSq(),o=i*.075*Math.max(0,Math.abs(c.dot(l))/Math.sqrt(a)+.12)/(a+12);for(let t=0;t<3;t++)n[e*3+t]+=r[t]*o}}e.geometry.setAttribute(`glo`,new ni(n,3))}),e}var e3=[-1,1].flatMap(e=>[6.35,10.6].map(t=>p4(e*t,.5-t*.052,t*.52-1.5)));function t3(){let e=[],t=[],n=[];e3.forEach((r,i)=>{for(let n=0;n<=70;n++)for(let a of[-.5,.5])e.push(a,i,n/70),t.push(r.x,r.y,r.z);for(let e=0;e<70;e++){let t=(i*71+e)*2;n.push(t,t+1,t+2,t+1,t+3,t+2)}});let r=new di;r.setAttribute(`position`,new B(e,3)),r.setAttribute(`aO`,new B(t,3)),r.setIndex(n);let i=new Et({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:{uT:{value:0},uL:{value:new V(.03,.035,.045)}},vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 aO; varying vec3 v; varying float vD; uniform float uT; void main(){ float u=position.z,d=420.*u*u*u+14.*u; v=vec3(position.x*2.,d,position.y); vD=u; float s=sign(aO.x),fr=min(1.,d/60.); vec3 p=aO+vec3(s*(8.5-abs(aO.x))*smoothstep(20.,260.,d)+.5*fr*sin(d*.09-uT*9.+position.y*2.),-d*.012+.35*fr*sin(d*.07-uT*7.+position.y),d); vec4 a=modelViewMatrix*vec4(p,1.),b=modelViewMatrix*vec4(p+vec3(0.,0.,1.),1.); vec2 t=b.xy/-b.z-a.xy/-a.z; t/=max(length(t),1e-6); a.xy+=vec2(-t.y,t.x)*position.x*2.*(.50+.30*min(d,3.)/3.+d*.022); gl_Position=projectionMatrix*a;
#include <logdepthbuf_vertex>
 }`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 v; varying float vD; uniform float uT; uniform vec3 uL; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){
#include <logdepthbuf_fragment>
 float d=v.y,e=1.-v.x*v.x; vec2 q=vec2(v.x*1.3+v.z*7.,d*.55/(1.+d*.03)-uT*16.); float w=.6*n(q)+.4*n(q*2.6+3.); float hot=pow(max(e,0.),2.5)*exp(-d*.55)*(.75+.5*n(vec2(d*2.-uT*40.,v.z))); float s=e*e*smoothstep(.30,.80,w+.25*exp(-d*.02))*smoothstep(0.,3.,d)*(.03+.12*exp(-d*.012))*(1.-smoothstep(.7,1.,vD)); gl_FragColor=vec4(vec3(1.05,.27,.05)*hot*.55+uL*s*2.2,s); }`});i.userData.log=1;let a=new H(r,i);return a.frustumCulled=!1,a.renderOrder=3,a}var n3=class{constructor(e){this.g=e,this.on=this.done=!1,this.state=`idle`;let t=this.root=new z;t.visible=!1,e.near.add(t),t.add(this.body=E4(),this.jet=t3());let n=(n,r,i,a,o)=>{let s=new mt(new vt({map:e.fx.dot.material.map,color:new V(...n),blending:2,depthWrite:!1,transparent:!0,fog:!1}));return s.position.set(r,i,a),s.userData.s=o,t.add(s),s};this.sparks=[n([2.4,.1,.05],-25.3,1.1,8,1.3),n([.1,2,.6],25.3,1.1,8,1.3),n([1.8,1.8,1.7],0,9.4,25,1.1)],this.beacon=n([5,.25,.1],0,-2.6,1,2.6),this.sig=n([1,.6,.1],16.5,1,4.3,.75),this.sparks.push(this.beacon,this.sig);let r=new di,i=[];this.hp=new Float32Array(744),this.hn=new Float32Array(744);for(let e=0;e<v4;e++)for(let t=0;t<y4;t++){let n=e*y4+t,r=e*y4+(t+1)%y4;i.push(n,n+y4,r,r,n+y4,r+y4)}r.setAttribute(`position`,new ni(this.hp,3)),r.setAttribute(`normal`,new ni(this.hn,3)),r.setIndex(i),this.hose=new H(r,w(`#1d1e1f`,.6,.1,{emissive:`#2a2119`,emissiveIntensity:.35,side:2})),this.hose.frustumCulled=!1,t.add(this.hose);let a=this.drogue=new z,o=w(`#b9bcb8`,.35,.7,{emissive:`#ffcf9a`,emissiveIntensity:.05});t.add(a),P(.085,.11,.34,w(`#4b4e4f`,.4,.8,{emissive:`#ffcf9a`,emissiveIntensity:.02}),0,0,-.62,a,18).rotation.x=Math.PI/2;for(let e=0;e<28;e++){let t=e/28*6.283,n=Math.cos(t),r=Math.sin(t);y([n*.09,r*.09,-.52],[n*.33,r*.33,-.06],.009,o,a,5)}let s=new H(new xt(.33,.016,8,48),o);s.position.z=-.06,a.add(s);let c=new H(new Ce(.43,.33,.17,40,1,!0),w(`#d3cbb4`,.9,0,{side:2,emissive:`#ffd9a8`,emissiveIntensity:.09}));c.rotation.x=Math.PI/2,c.position.z=.02,a.add(c),C(a),this.rimM=new Sn({color:0});for(let e=0;e<12;e++){let t=e/12*6.283,n=new H(new _r(.014,8,6),this.rimM);n.position.set(Math.cos(t)*.4,Math.sin(t)*.4,.06),a.add(n)}C(a),this.mist=Array.from({length:26},()=>{let n=new mt(new vt({map:e.fx.dot.material.map,color:`#8fa0b4`,transparent:!0,depthWrite:!1,opacity:0,fog:!1}));return n.visible=!1,t.add(n),{o:n,l:0,v:p4()}}),t.traverse(e=>{e.layers.enable(4),e.isMesh&&(e.castShadow=e.receiveShadow=!1)}),this.p=p4(),this.v=p4(),this.b=_4.clone(),this.bv=p4(),this.tip=p4(),this.q=new en,this.e=new ut,this.whip=0,this.flow=0,this.out=0,this.clos=0}begin(e=2900){let t=this.g.f;this.on=!0,this.state=`join`,this.t=0,this.root.visible=!0,this.hdg=t.hdg,this.alt=m4,this.x=t.x+Math.sin(t.hdg)*e+60,this.z=t.z-Math.cos(t.hdg)*e,t.hold={alt:6994,hdg:t.hdg},this.whip=this.flow=0,this.b.copy(_4),this.bv.set(0,0,0),this.g.say(`t1`),!this.asked&&!this.fed&&(this.asked=!0,this.g.msg(`Choose the fuel. Low: sharp photos, missiles. High: soft photos, fighters. Lever <kbd>U</kbd>`,14))}rel(){let e=this.g.f,t=e.x-this.x,n=e.z-this.z,r=Math.cos(this.hdg),i=Math.sin(this.hdg);return this.p.set(t*r+n*i,e.alt-this.alt,-t*i+n*r)}tipOf(e){let t=this.g.f;return e.copy(x4).applyQuaternion(this.q.setFromEuler(this.e.set(t.pitch,0,-t.roll,`YXZ`))).add(this.p)}get range(){return this.p.z-_4.z+x4.z}capture(){let e=this.g.f;this.v.set(0,e.v*Math.sin(e.gam),h4-e.v),this.state=`pre`,e.form=(e,t,n,r)=>this.fly(e,t,n,r),e.hold=null,e.ap=!0,e.brk=0,this.g.warp=1,this.t=0,this.fed||this.g.say(`t6`)}pump(e){let t=this.g.f,n=b4-t.ker,r=Math.min(e,n),i=n>.001?r/n:1,a=t.hi?`bor`:`fuel`;this.fed=!0,t[a]+=(100-t[a])*i,t.ker=n-r<.001?b4:t.ker+r}fly(e,t,n,r){let i=this.g,a=i.K,o=i.t,s=this.tipOf(this.tip),c=this.state===`contact`,l=.55+.5*t.ker/100,u,d,f;if(t.ap){let e=c?_4.x:this.b.x,t=c?_4.y:this.b.y,n=e-s.x,r=t-s.y,i=Math.hypot(n,r)<.3,a=c?_4.z-1.5-s.z:(this.state===`pre`||!i&&s.z>_4.z+1.5?_4.z+9:this.b.z-1)-s.z;u=d4(n*1.1,-6,6),d=d4(r*1.1,-5,5),f=this.state===`pre`?d4(a*.22,-14,5):d4(a*.8,-1.15,1.5)}else u=n.roll*1.7,d=n.pitch*1.5,this.clos+=(+!!a.KeyR-!!a.KeyF)*e*1.6,!a.KeyR&&!a.KeyF&&(this.clos*=Math.exp(-e*(c?1.6:.45))),this.clos=d4(this.clos,-3,3),f=-this.clos,u+=.16*Math.sin(o*.31+1)+.1*Math.sin(o*.83),d+=.13*Math.sin(o*.27)+.09*Math.sin(o*.71+2)-(c?.07:0);this.back>0&&(this.back-=e,f=2.4);let p=Math.min(1,e/l),m=f4(4,0,Math.abs(this.p.y+1.5-2.5))*.5+.25;this.v.x+=(u-this.v.x)*p+Math.sin(o*5.1)*Math.sin(o*2.3)*m*e,this.v.y+=(d-this.v.y)*p+Math.sin(o*6.3+1)*Math.sin(o*1.9)*m*e,this.v.z+=(f-this.v.z)*p,this.p.addScaledVector(this.v,e),this.p.y>1&&(this.p.y=1,this.v.y=Math.min(0,this.v.y)),t.v=h4-this.v.z,t.gam=this.v.y/t.v,t.gamCmd=0,t.hdg=this.hdg,t.roll+=(d4(this.v.x*.03+n.roll*.05,-.16,.16)-t.roll)*Math.min(1,e*1.6),t.pitch+=(r+t.gam*.8+(t.ap?0:n.pitch*.008)-t.pitch)*Math.min(1,e*2),t.thr=d4(.09+.05*t.ker/100-(f-this.v.z)*.05,.02,.5)}part(e){let t=this.g;this.whip=e?.35:1,this.puff(e?26:16),t.audio.breakaway(),t.shake=Math.max(t.shake||0,e?.5:1.2)}puff(e){for(let t of this.mist.slice(0,e))t.l=t.m=.7+Math.random()*1.1,t.o.visible=!0,t.o.position.copy(this.b).add(p4((Math.random()-.5)*.3,(Math.random()-.5)*.3,Math.random()*.4)),t.v.set((Math.random()-.5)*2.2,(Math.random()-.5)*2+.3,5+Math.random()*16)}finish(e){let t=this.g,n=t.f;n.form=n.hold=null,n.brk=0,this.done=!0,n.ap=!0,n.gamCmd=0,n.roll=0,e?(this.pump(b4),this.on=this.root.visible=!1,this.state=`idle`,t.view===`oper`&&t.setView(`cockpit`),n.thr=1):(this.state=`leave`,this.t=0,t.say(`t4`))}skip(){let e=this.g;this.on&&this.state!==`leave`&&!this.jump&&(this.jump=!0,e.fade(1,.5),setTimeout(()=>{this.finish(!0),this.jump=!1,e.fade(0,1)},700))}update(e,t){let n=this.g,r=n.f;for(let t of this.mist)t.l>0&&(t.l-=e,t.o.position.addScaledVector(t.v,e),t.o.scale.setScalar(.35+(t.m-t.l)*2.6),t.o.material.opacity=Math.max(0,t.l/t.m)*.22,t.o.visible=t.l>0);if(this.out+=Math.sign((this.on&&this.state!==`leave`&&this.state!==`join`?1:0)-this.out)*Math.min(e/4,Math.abs((this.on&&this.state!==`leave`&&this.state!==`join`?1:0)-this.out)),!this.on)return;if(n.dead||n.phase!==`cruise`){this.on=this.root.visible=!1;return}this.t+=e;let i=h4;if(this.state===`leave`){let t=f4(1.5,9,this.t);this.bank=-.5*t,this.hdg-=.05*t*e,this.alt+=9*t*e,i+=6*t}else this.bank=0,r.form&&(this.hdg=r.hdg);if(this.x+=Math.sin(this.hdg)*i*e,this.z-=Math.cos(this.hdg)*i*e,r.form){let e=Math.cos(this.hdg),t=Math.sin(this.hdg);r.alt=this.alt+this.p.y,r.x=this.x+this.p.x*e-this.p.z*t,r.z=this.z+this.p.x*t+this.p.z*e}else this.rel();let a=this.tipOf(this.tip);if(this.state===`join`){let e=this.p.z-(_4.z-x4.z+14),t=_4.x-x4.x-this.p.x;if(r.brk=0,r.ap&&r.hold){r.hold.hdg=this.hdg+d4(t/420,-.3,.3)-d4(this.v.x/60,-.1,.1);let n=h4+d4(e*.06,-10,80)-r.v;r.thr=d4(.05+Math.sin(r.gam)*.5+n*.05,0,1),r.brk=n<-2?d4(-n/12,0,1):0}e<130&&e>-40&&Math.hypot(t,this.p.y+5)<160&&Math.abs(r.v-h4)<30&&this.capture(),e<-2500&&r.ap&&this.begin()}let o=this.state===`contact`,s=this.bv,c=+!o;if(o)this.b.copy(a);else{let n=Math.max(0,a.z-this.b.z),r=.1*Math.exp(-n*.8)*c,i=_4.x+.17*Math.sin(t*.55)+.06*Math.sin(t*1.7)+r,o=_4.y+.13*Math.sin(t*.8+1)+.05*Math.sin(t*2.1)+r*.6+this.whip*.8*Math.sin(t*9);s.x+=((i-this.b.x)*9-s.x*3.4)*e,s.y+=((o-this.b.y)*9-s.y*3.4)*e,s.z+=((_4.z-this.b.z)*6-s.z*3.4)*e,this.b.addScaledVector(s,e)}if(this.whip*=Math.exp(-e*.9),this.state===`pre`&&this.t>3&&a.z-_4.z<11&&Math.hypot(a.x-_4.x,a.y-_4.y)<1&&Math.abs(this.v.z)<1.2&&(this.state=`astern`,r.ap=!1,this.clos=0,this.last=a.z-this.b.z,n.say(`t2`),n.caps(`W A S D R F`,12),n.msg(`<kbd>H</kbd> let the autopilot do it`,9)),r.form){let t=Math.exp(-((a.x-10.6)**2+(a.y+.4)**2)/7);t>.05&&(n.shake=Math.max(n.shake||0,.5*t),this.v.y+=(Math.random()-.5)*9*t*e,this.v.x+=(Math.random()-.5)*9*t*e)}if(this.state===`astern`){let e=a.z-this.b.z,i=Math.hypot(a.x-this.b.x,a.y-this.b.y),o=-this.v.z;this.last>0&&e<=0&&!(this.back>0)&&(i<.44&&o<2.1?(this.state=`contact`,this.t=0,n.audio.clunk(),n.audio.lock(0),n.shake=Math.max(n.shake||0,.7),this.whip=.15,n.say(`t3`),r.ap=r.ap):(this.back=2.6,this.clos=0,i<1.3&&(this.whip=1,s.set((this.b.x-a.x)*5,(this.b.y-a.y)*5+1.5,0),n.audio.clunk(),n.shake=1),n.msg(i<.44?`Too fast. Close at under 2 m/s`:`Missed the basket. Line up again`,4),t>(this.scold||0)&&(this.scold=t+9,n.say(`t5`)))),this.last=e}if(this.flow=Math.max(0,Math.min(1,this.flow+(o&&this.t>1.5?e:-e*3))),o){this.flow>.3&&this.pump(2.15*e*this.flow);let i=a.z-_4.z,o=Math.hypot(a.x-_4.x,a.y-_4.y);this.edge=Math.max(o/3,i/2.6,-i/6.5),this.edge>.72&&t>(this.nb||0)&&(this.nb=t+.5,n.audio.warn()),this.edge>1?(this.state=`astern`,this.last=-1,this.back=2.2,this.clos=0,this.part(!1),n.say(`t5`)):r.ker>=b4&&(this.part(!0),this.finish())}this.state===`leave`&&(this.t<3?(r.thr=.02,r.brk=.25):(r.brk=0,r.thr=Math.min(1,r.thr+e*.4),!this.lit&&r.thr>.9&&(this.lit=1,n.audio.jolt(.9),n.shake=1.2)),r.hold=this.t<7?{alt:6960,hdg:this.hdg0??=this.hdg}:null,this.t>26&&(this.on=this.root.visible=!1,this.state=`idle`,n.view===`oper`&&n.setView(`cockpit`)))}pose(e,t,n){let r=this.g;if(r.plane.probe(this.out),!this.on)return;let i=this.root;i.rotation.set(0,-this.hdg,0),i.position.copy(this.p).applyAxisAngle(p4(0,1,0),-this.hdg).multiplyScalar(-1).add(e),this.bank&&i.rotateZ(-this.bank),i.updateMatrixWorld(!0);let a=this.state===`contact`,o=this.b,s=p4(),c=this.whip,l=p4(),u=this.state===`leave`?1-f4(2,8,this.t):this.state===`join`?0:1,d=Math.max(.02,u);a&&this.tipOf(o),l.copy(g4).lerp(o,d),this.drogue.visible=d>.05;let f=p4(0,0,.55);this.drogue.position.copy(l);let p=l.clone().sub(f),m=Math.max(0,_4.z-o.z)*.16,h=e=>(s.copy(g4).lerp(p,e),s.y=g4.y+(p.y-g4.y)*(1-(1-e)**1.7)-m*4*e*(1-e)+c*.7*Math.sin(e*9-n*12)*e*(1-e)*2,s.x+=c*.35*Math.sin(e*7-n*10)*e*(1-e)*2,s),g=h(0).clone(),_=p4(),v=p4(),y=p4();for(let e=0;e<=v4;e++){let t=h(e/v4).clone();_.copy(h(Math.min(1,(e+1)/v4))).sub(e===v4?g:t),_.lengthSq()<1e-9&&_.set(0,0,1),_.normalize(),y.set(1,0,0),v.crossVectors(_,y).normalize();for(let n=0;n<y4;n++){let r=n/y4*6.283,i=Math.cos(r),a=Math.sin(r),o=(e*y4+n)*3;for(let[e,n]of[[`x`,0],[`y`,1],[`z`,2]]){let r=y[e]*i+v[e]*a;this.hn[o+n]=r,this.hp[o+n]=t[e]+r*.052}}g.copy(t)}let b=this.hose.geometry.attributes;b.position.needsUpdate=b.normal.needsUpdate=!0,this.hose.visible=d>.05,this.drogue.rotation.set(d4((this.b.y-_4.y)*.12,-.2,.2)+c*.25*Math.sin(n*11),d4((this.b.x-_4.x)*-.12,-.2,.2),0);{let e=this.jet.material.uniforms;e.uT.value=n%1e3,r.dumpL&&e.uL.value.copy(r.dumpL).addScalar(.015)}let x=d4(i.position.distanceTo(t.position)*.01,0,30);for(let e of this.sparks)e.scale.setScalar(Math.max(e.userData.s,x*(e===this.beacon?1.5:1)*(e===this.sig?.3:1)));this.beacon.material.opacity=n%1.1<.09?1:.04;let S=a&&this.flow>.3?[.1,2.6,.5]:this.back>0||c>.5?n%.3<.15?[3,.1,.05]:[.2,0,0]:[2.6,1.3,.15];this.sig.material.color.setRGB(...S),this.rimM.color.setRGB(...a?[.2,1.6,.5]:[2.2,1.5,.7])}shoot(e){return e.position.set(2+(Math.random()-.5)*.004,2.9,25.6).applyMatrix4(this.root.matrixWorld),e.up.set(0,1,0),e.lookAt(p4(14.6,-3.4,41).applyMatrix4(this.root.matrixWorld)),50}get need(){let e=this.g.f;return this.on&&this.state===`join`&&!e.ap?`ap`:null}strip(e,t){let n=this.g.f,r=(t,n,r,i=34,a=`left`,o=`#66ff9a`)=>{e.fillStyle=o,e.font=i+`px "PT Mono"`,e.textAlign=a,e.fillText(t,n,r)},i=`#66ff9a`,a=`#ffd36a`,o=this.tip,s=this.state===`contact`,c=this.state===`astern`||s,l=o.z-this.b.z;r(`ИЛ-78`,24,46,32),r(n.hi?`BORON: HIGH`:`HYDROGEN: LOW`,170,46,32,`left`,this.fed||t%1<.7?i:a),r(s?`CONTACT`:this.state===`leave`?`TANKS FULL`:this.state===`astern`?this.back>0?`BACK OFF`:`CLEAR TO JOIN`:n.ap?`JOINING`:`AUTOPILOT OFF`,24,98,38,`left`,s?i:a),r(s?`HOLD POSITION`:`RANGE ${l>950?(l/1e3).toFixed(1)+` km`:Math.max(0,l).toFixed(+(l<20))+` m`}`,24,150,34);let u=n.form?-this.v.z:n.v-h4;r(`CLOSING ${u>=0?`+`:`-`}${Math.abs(u).toFixed(1)} m/s`,24,200,34,`left`,c&&!s&&u>2?`#ff8a6a`:i),r(`KEROSENE ${Math.round(n.ker)}%`,24,256,34),e.strokeStyle=`#2f7a4c`,e.lineWidth=2,e.strokeRect(330,232,300,26),e.fillStyle=`#3fd977`,e.fillRect(330,232,3*n.ker,26),e.strokeStyle=`#2f7a4c`,e.beginPath(),e.arc(830,146,118,0,7),e.stroke(),e.strokeStyle=i,e.lineWidth=3,e.beginPath(),e.moveTo(808,146),e.lineTo(852,146),e.moveTo(830,124),e.lineTo(830,168),e.stroke();let d=s?[_4.x-o.x,_4.y-o.y]:[this.b.x-o.x,this.b.y-o.y],f=s?118/3:l>60?.8:34,p=Math.min(1,110/Math.max(1,Math.hypot(...d)*f));if(e.strokeStyle=Math.hypot(...d)<(s?1.8:.42)?i:a,e.lineWidth=5,e.beginPath(),e.arc(830+d[0]*f*p,146-d[1]*f*p,s?20:15,0,7),e.stroke(),s){let t=d4((o.z-_4.z)/6.5,-1,.4);e.fillStyle=Math.abs(t)<.3?i:a,e.fillRect(976,146+t*100-5,34,10),e.strokeStyle=`#2f7a4c`,e.strokeRect(976,46,34,140)}}},r3=(e,t,n)=>Math.max(t,Math.min(n,e)),i3=[[`bat`,`c1`,`BATTERY`,[.36,.42],2.2],[`inv`,`c2`,`GYROS`,[.05,.42],3.4],[`oxy`,`c3`,`OXYGEN`,[.36,.78],2.4],[`pump`,`c4`,`FUEL PUMP`,[-.08,.38],2.2],[`chill`,`c5`,`HYDROGEN LINES`,[.32,.38],6.5],[`start`,`c6`,`ENGINE 1`,[.12,-.16],1],[`start`,`c7`,`ENGINE 2`,[.12,-.16],1],[`gen`,`c8`,`GENERATORS`,[.26,.42],2],[`stick`,`c9`,`CONTROLS`,[0,0],1.2]],a3=[`bat`,`inv`,`oxy`,`pump`,`chill`,`gen`],o3=class{constructor(e){this.g=e,this.on=!1,this.reset()}reset(){this.k=0,this.at=0,this.set={},this.gyro=this.cold=this.ins=0,this.auto=this.rush=this.sent=!1,this.seen={},this.said=-1,this.test=0,this.free=0}begin(){this.reset(),this.on=!0,this.at=this.g.t+1.6,this.g.power=.09}hurry(){if(!this.on||this.rush)return;let e=this.g;this.rush=!0,this.sent=!1,this.at=Math.min(this.at,e.t),e.hush(),e.msg(`Fast start`,3.6)}skip(){this.on=!1;for(let e of a3)this.set[e]=1;this.gyro=this.cold=this.ins=1,this.g.power=1}get need(){return this.on&&this.said===this.k?i3[this.k]?.[0]:null}look(){return this.on&&this.rush?this.g.t>this.free?[.16,this.k<5?.4:.12]:null:this.on&&this.g.t>this.free&&this.said===this.k?i3[this.k]?.[3]:null}next(){let e=this.need,t=this.k;e&&e!==`stick`&&this.g.hand(e,()=>{this.k===t&&this.need===e&&this.use(e)},void 0,this.rush?2:1)}use(e){let t=this.g,n=t.audio,r=t.f;if(!(this.on&&e&&i3[this.k]&&(e!==this.need||e===`gen`)&&t.harm.start(e,this))){if(!this.on||!e||!i3[this.k]||e!==this.need)return n.deny();if(e!==`start`&&(this.set[e]=1,n.click(),n.system(e)),e===`bat`&&(t.power=.55,this.test=t.t+1.9),e===`inv`&&(t.power=1),e===`chill`)for(let e of this.rush?[500]:[1300,2900,4300])setTimeout(()=>n.creak(),e);e===`start`&&(n.press(),r[this.k===5?`run`:`run2`]=1,n.system(`engine`)),this.at=t.t+(this.rush?.1:i3[this.k][4]),this.sent=!1,this.k++}}back(e){this.k=e,this.said=-1,this.sent=!1,this.at=this.g.t+2.5}dark(){let e=this.g.f;this.set={},this.gyro=this.ins=0,e.run=e.run2=0,this.g.power=.09,this.g.audio.clunk(),this.back(0)}update(e,t){let n=this.g,r=n.f,i=this.set,a=this.rush;this.gyro+=(+!!i.inv-this.gyro)*Math.min(1,e*(a?2:.55)),this.cold=r3(this.cold+(i.chill?e/(a?1.4:6):0),0,1),this.ins=r3(this.ins+(i.inv?e/(a?3.5:22):0),0,1);{let e=this.on&&!a&&n.phase===`cockpit`;e!==this.w&&(this.w=e,document.body.classList.toggle(`waking`,e))}if(!this.on)return;if(a)for(let[t,n]of[[`run`,`spool`],[`run2`,`spool2`]])r[n]+=(r[t]-r[n])*Math.min(1,e*1.6);(a||this.k>4)&&n.field.toCover();let o=i3[this.k],s=n.t>this.at&&(this.k!==6||r.spool>.6)&&(this.k!==7||r.spool2>.6);if(!o)n.t>this.at+(a?.5:4.2)?(this.on=!1,n.clear()):!a&&this.said!==this.k&&s&&(this.said=this.k,n.say(`c10`));else if(s&&this.said!==this.k&&(this.said=this.k,this.told=n.t,a||n.say(o[1],!0),a||(o[0]===`stick`?n.caps(`W A S D`,9):this.k||n.msg(`<kbd>I</kbd> next switch &nbsp; <kbd>Enter</kbd> fast start`,7))),this.need===`stick`){let e=this.seen,r=a||this.auto,i=(n.t-this.told)*(a?8:3),o=r?{pitch:Math.sin(i),roll:Math.cos(i)}:t;r&&(t.pitch=o.pitch,t.roll=o.roll),o.pitch>.6&&(e.a=1),o.pitch<-.6&&(e.b=1),o.roll>.6&&(e.c=1),o.roll<-.6&&(e.d=1),e.a&&e.b&&e.c&&e.d&&(n.audio.clunk(),this.at=n.t+(a?.1:.8),this.k++)}else a?this.need&&!this.sent&&(this.sent=!0,this.next()):this.auto&&this.need&&n.t>this.told+1.5&&(this.told=n.t,this.next())}crt(e,t){let n=(t,n,r,i=25,a=`left`,o=`#66ff9a`)=>{e.fillStyle=o,e.font=i+`px "PT Mono"`,e.textAlign=a,e.fillText(t,n,r)};n(`START-UP`,14,32,27),n(`NAV ${Math.round(this.ins*100)}%`,498,32,27,`right`,this.ins<1&&t%.8<.4?`#2f9a5c`:`#66ff9a`),i3.forEach((r,i)=>{let a=74+i*36,o=i<this.k,s=i===this.k&&this.said===i;s&&(e.fillStyle=`rgba(102,255,154,.16)`,e.fillRect(8,a-26,496,34)),n(r[2],20,a,25,`left`,s?`#ffe9a8`:o?`#66ff9a`:`#2f7a4c`),n(o?`OK`:s?t%.8<.5?`<`:``:`-`,492,a,25,`right`,s?`#ffd36a`:o?`#66ff9a`:`#2f7a4c`)})}strip(e,t){let n=this.g.f,r=(t,n,r,i=34,a=`left`,o=`#66ff9a`)=>{e.fillStyle=o,e.font=i+`px "PT Mono"`,e.textAlign=a,e.fillText(t,n,r)},i=(t,n,i,a)=>{r(t,24,n,32),e.strokeStyle=`#2f7a4c`,e.lineWidth=2,e.strokeRect(330,n-26,420,28),e.fillStyle=`#3fd977`,e.fillRect(330,n-26,420*r3(i,0,1),28),r(a,1e3,n,32,`right`)},a=e=>e*32;i(`ENGINE 1`,48,a(n.spool)/40,Math.round(a(n.spool))+` %`),i(`ENGINE 2`,104,a(n.spool2)/40,Math.round(a(n.spool2))+` %`);let o=Math.round(18-271*(1-(1-this.cold)**1.6));i(`H2 LINES`,160,this.cold,o+`°C`),i(`KEROSENE`,216,n.ker/100,Math.round(n.ker)+` %`),r(n.ker<50?`LIGHT FOR TAKEOFF. TANKER AT 7 km`:``,24,272,30,`left`,`#ffe9a8`)}},s3={x:-210,w:30,z0:1400,z1:-2600,aim:1080},c3={x:-19.5,z:-21,r:-.7},l3=(e,t,n)=>(n=Math.max(0,Math.min(1,(n-e)/(t-e))))*n*(3-2*n),u3=(e,t,n)=>e+(t-e)*n,d3=(e,t)=>{let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)|0;return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296},f3=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;return i=i*i*(3-2*i),a=a*a*(3-2*a),u3(u3(d3(n,r),d3(n+1,r),i),u3(d3(n,r+1),d3(n+1,r+1),i),a)},p3=(e,t,n=5)=>{let r=0,i=.5;for(let a=0;a<n;a++)r+=i*f3(e,t),e=e*2.03+11.3,t=t*2.03+5.7,i*=.5;return r},m3=e=>3700+650*Math.sin(e*42e-5+.6)+190*Math.sin(e*.0017)+60*Math.sin(e*.0061);function h3(e,t){let n=Math.max(0,Math.abs(e+90)-620),r=Math.max(0,t-2400,-3500-t),i=Math.hypot(n,r),a=l3(0,7e3,i),o=l3(-260,520,m3(e)-t);return u3(-22,i>0?l3(0,900,i)*(p3(e*.0011,t*.0011)-.34)*34+a*Math.max(0,p3(e*33e-5+3,t*33e-5)-.3)*1150+a*a*120*p3(e*.0014,t*.0014):0,o)}var g3=[[-10500,-25500,3456,11500,1,0],[4200,-27500,2741,10500,2,.1],[12600,-26500,2189,9e3,3,.16],[-24e3,-21e3,1500,9e3,4,0]],_3=`float kh(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float kn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(kh(i),kh(i+vec2(1,0)),f.x),mix(kh(i+vec2(0,1)),kh(i+vec2(1,1)),f.x),f.y); }
float kf(vec2 p){ return .5*kn(p)+.26*kn(p*2.03+3.1)+.14*kn(p*4.1+7.7)+.1*kn(p*8.3+1.3); } float bx(vec2 p,vec2 c,vec2 h){ vec2 d=abs(p-c)-h; return length(max(d,0.))+min(max(d.x,d.y),0.); }
`;function v3(){let e=new ar({roughness:.95,metalness:0,envMapIntensity:.55});return e.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vW; varying vec3 vWn;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vW=(modelMatrix*vec4(position,1.)).xyz; vWn=normalize(mat3(modelMatrix)*normal);`),e.fragmentShader=`varying vec3 vW; varying vec3 vWn; float kRough,kBump;
`+_3+e.fragmentShader.replace(`#include <map_fragment>`,`vec2 w=vW.xz; float px=length(fwidth(w))*.7+1e-3; float D=length(vW-cameraPosition);
    float big=kf(w*.0016),mid=kf(w*.021),wind=kn(vec2(w.x*.55+w.y*.13,w.y*.055)),fine=(1.-smoothstep(.03,.4,px));
    vec3 snow=vec3(.84,.875,.93)*(.90+.12*mid)*(1.+.10*(wind-.5)*(1.-smoothstep(.1,.8,px)))*(1.+.10*fine*(kn(w*9.)-.5));
    // birch scrub far off is only a brown-grey stain on the snow; near by the trees themselves stand there
    float fl=bx(w,vec2(-90.,-600.),vec2(330.,2350.)); float wood=smoothstep(.47,.60,kf(w*.0042+4.)+.12*(kn(w*.05)-.5))*smoothstep(0.,120.,fl)*smoothstep(-3.,2.,vW.y)*(1.-smoothstep(420.,640.,vW.y)); vec3 C=mix(snow,vec3(.115,.105,.10)*(.6+.9*kn(w*vec2(.11,.12))),wood*mix(.30,.80,smoothstep(300.,2600.,D)));
    float steep=1.-vWn.y; float rock=smoothstep(.10,.34,steep+.28*(kf(w*.004)-.5)+.16*(kn(w*.03)-.5)); C=mix(C,vec3(.085,.075,.072)*(.7+.7*mid),rock*.86);
    float shore=smoothstep(-2.6,-4.6,vW.y); C=mix(C,vec3(.035,.034,.036),shore); C=mix(C,vec3(.62,.68,.72),smoothstep(.55,.62,kf(w*.06))*shore*smoothstep(-6.6,-5.2,vW.y));
    kRough=.95;
    // paving, swept but never clean
    vec2 rp=w-vec2(${s3.x}.,-600.); float rw=bx(w,vec2(${s3.x}.,-600.),vec2(30.,2000.)),tx=bx(w,vec2(-105.,0.),vec2(106.,12.)),ap=bx(w,vec2(0.,-4.),vec2(66.,62.)),pv=min(rw,min(tx,ap)); float jag=(kn(w*.35)-.5)*2.4+(kn(w*1.7)-.5)*.8; float on=smoothstep(.4+px,-.4-px,pv+jag*.5+.9);
    if(on>.001){ vec2 q=(rw<0.?rp:w)/7.5; vec2 cq=abs(fract(q)-.5); float sl=kh(floor(q)+3.); float gp=smoothstep(.5-.006-px/7.5*.8,.5,max(cq.x,cq.y))*min(1.,.09/px); vec3 P=vec3(.150,.150,.148)*(.80+.34*sl)*(.82+.36*kf(w*.9))*(1.-.55*gp); P*=1.-.35*smoothstep(.62,.8,kf(w*.11+9.));
      float t=${s3.z0}.-w.y,ax=abs(rp.x),mk=0.; float aa=px*.6+.03; if(rw<0.){ float te=min(t,4000.-t); mk=max(mk,smoothstep(aa,-aa,abs(ax-28.)-.45)); mk=max(mk,smoothstep(aa,-aa,ax-.45)*step(fract(t/50.),.6)*step(75.,te)); mk=max(mk,step(6.,te)*step(te,36.)*smoothstep(aa,-aa,abs(fract(ax/4.4)-.5)*4.4-1.1)*step(ax,26.4)*step(1.6,ax)); for(int i=0;i<3;i++){ float a=150.+float(i)*150.; mk=max(mk,step(a,te)*step(te,a+(i==1?45.:22.))*smoothstep(aa,-aa,abs(ax-9.)-(i==1?3.:1.8))); }
        float rub=exp(-pow((t-470.)/300.,2.))*smoothstep(8.,2.,ax)*(.35+.65*kn(vec2(rp.x*2.6,w.y*.012))); P*=1.-.72*rub; mk*=1.-.75*rub; }
      if(tx<0.&&rw>0.) mk=max(mk,smoothstep(aa,-aa,abs(w.y)-.12)*.8); mk*=.55+.45*smoothstep(.25,.5,kf(w*1.3+2.)); P=mix(P,tx<0.&&rw>0.?vec3(.45,.30,.04):vec3(.60,.60,.58),mk*.9);
      float edge=smoothstep(-9.,0.,pv),dr=kf(vec2(w.x*.10+w.y*.02,w.y*.022)+3.)+.30*(kn(vec2(w.x*.9,w.y*.16))-.5)+.42*edge; float sn=smoothstep(.60,.80,dr); float ice=smoothstep(.45,.62,kf(w*.05+20.))*(1.-sn); P=mix(P,P*.72+vec3(.018,.022,.028),ice); P=mix(P,snow*.92,sn*.9); C=mix(C,P,on); kRough=mix(kRough,mix(mix(.88,.52,ice),.95,sn),on); }
    diffuseColor.rgb=C;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=kRough;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
    { float f=(1.-smoothstep(.02,.35,px)); if(f>.01){ vec2 e=vec2(.12,0.); float s=.10*(1.-on*.85); vec2 a=vec2(w.x*1.1+w.y*.26,w.y*.16),b=w*2.6; float h0=kn(a)+.35*kn(b); vec2 g=vec2(kn(a+vec2(1.1,0.)*e.x)+.35*kn(b+2.6*e.xy)-h0,kn(a+vec2(.26,.16)*e.x)+.35*kn(b+2.6*e.yx)-h0)/e.x; normal=normalize(normal-f*s*(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz); } float h1=kf(w*.011),q=9.; vec2 G=vec2(kf((w+vec2(q,0.))*.011)-h1,kf((w+vec2(0.,q))*.011)-h1)/q; normal=normalize(normal-3.5*(1.-on)*smoothstep(4.,40.,pv)*(viewMatrix*vec4(G.x,0.,G.y,0.)).xyz); }`)},e.customProgramCacheKey=()=>`kamground`,e}function y3(e){let t=new ar({color:`#0a1a24`,roughness:.16,metalness:0,envMapIntensity:.8});return t.onBeforeCompile=t=>{t.uniforms.uT=e,t.vertexShader=`varying vec3 vW;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 vW=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`varying vec3 vW; uniform float uT;
`+_3+t.fragmentShader.replace(`#include <map_fragment>`,`vec2 w=vW.xz; float px=length(fwidth(w))*.7+1e-3; { float c=kf(w*.012+vec2(uT*.01,0.)); float cap=smoothstep(.70,.78,kn(w*.09+uT*.13)*.6+c*.5)*(1.-smoothstep(1.,14.,px)); diffuseColor.rgb=mix(diffuseColor.rgb*(.7+.7*c),vec3(.55),cap*.6); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
    { vec2 G=vec2(0.); float a=.5,f=.035; for(int i=0;i<4;i++){ float k=1.-smoothstep(.15,.7,px*f); if(k>0.){ vec2 q=w*f+uT*vec2(.21,-.33)*float(i+1)*.6; float h0=kn(q); G+=k*a*vec2(kn(q+vec2(.3,0.))-h0,kn(q+vec2(0.,.3))-h0); } f*=2.6; a*=.8; } normal=normalize(normal-.55*(viewMatrix*vec4(G.x,0.,G.y,0.)).xyz); }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=mix(.16,.42,smoothstep(1.,40.,px));`)},t.customProgramCacheKey=()=>`kamsea`,t}var b3=(e,t,n,r)=>{let i=new Float32Array((e+1)*(t+1)*3),a=[];for(let r=0;r<=t;r++)for(let o=0;o<=e;o++){let s=r*(e+1)+o;i.set(n(o/e,r/t),s*3),o<e&&r<t&&a.push(s,s+e+1,s+1,s+1,s+e+1,s+e+2)}let o=new di;o.setAttribute(`position`,new ni(i,3)),o.setIndex(a),o.computeVertexNormals();let s=new H(o,r);return s.receiveShadow=!0,s};function x3(){let e=new z,t=w(`#4a5340`,.6,.15),n=w(`#0b1013`,.08,.6),r=w(`#17181a`,.8),i=w(`#0e0e0f`,.95),a=w(`#5b5a43`,.95),o=w(`#cfd8e2`,.95),s=(...t)=>F(...t,e);s(1.7,.55,3.9,t,0,.92,0),s(1.5,.22,1.25,t,0,1.24,-1.28),s(1.45,.5,.05,n,0,1.6,-.6).rotation.x=.16,s(1.6,.74,2.1,a,0,1.6,.75),s(1.62,.3,1.3,n,0,1.68,.45),s(1.5,.04,1.9,o,0,1.99,.75),s(1.1,.36,.05,r,0,.98,-1.96);for(let n of[-1,1]){P(.115,.115,.04,x(5,4.4,3),n*.66,1.02,-1.97,e,18).rotation.x=1.5708;for(let r of[-1.2,1.2])s(.34,.1,1,t,n*.88,1.02,r),P(.37,.37,.22,i,n*.84,.37,r,e,24).rotation.z=1.5708,P(.18,.18,.24,t,n*.84,.37,r,e,14).rotation.z=1.5708;s(.02,.06,.14,r,n*.87,1.1,-.1)}return s(1.75,.14,.12,r,0,.62,-2.05),s(1.75,.14,.12,r,0,.62,2.02),P(.36,.36,.2,i,.3,1.05,2.08,e,24).rotation.x=1.5708,C(e)}var S3=class{constructor(){let e=this.group=new z,t=v3(),n=w(`#cdd6e0`,.95),r=w(`#6d6c68`,.9),i=w(`#5d6668`,.5,.6);w(`#191b1c`,.8);let a=w(`#9a2a1c`,.7);this.uT={value:0};let o=7,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff,c=e=>{let t=(e*2-1)*5.4;return-100+150*Math.sinh(t)},l=e=>{let t=(e*2-1)*5.4;return-100+150*Math.sinh(t)};e.add(b3(260,300,(e,t)=>{let n=c(e),r=l(t);return[n,h3(n,r),r]},t)),e.add(b3(60,60,(e,t)=>[u3(-6e4,6e4,e),-6,u3(2300,9e4,t)],y3(this.uT)));for(let[n,r,i,a,o,s]of g3)e.add(b3(260,90,(e,t)=>{let c=e*6.28319,l=t**1.25,u=l*a,d=Math.cos(c),f=Math.sin(c),p=p3(d*7+o*9,f*7+l*3.2,4)-.47,m=p3(d*22+o,f*22+l*9,3)-.44,h=i*((1-l)**2.35*.82+.18*(1-l))-(s?i*.05*Math.exp(-((l/.045)**2)):0)+(p*900+m*260)*Math.sin(Math.min(1,l*1.7)*3.14159)*.55;return[n+f*u,h-60*l,r+d*u]},t));let u=g(256,256,(e,t,n)=>{for(let r=0;r<90;r++){let r=s()*6.28,i=s()*74,a=128+Math.cos(r)*i,o=128+Math.sin(r)*i*.62,c=18+s()*44,l=e.createRadialGradient(a,o,0,a,o,c);l.addColorStop(0,`rgba(255,255,255,.13)`),l.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=l,e.fillRect(0,0,t,n)}}),d=(t,n,r,i,a,o,c=`#29313b`)=>{let l=new mt(new vt({map:u,transparent:!0,depthWrite:!1,opacity:o,color:c,rotation:s()*.5-.25}));return l.position.set(t,n,r),l.scale.set(i,a,1),e.add(l),this.mist=(this.mist??new Set).add(l.material),l};for(let e=0;e<16;e++)d(4200+e*e*13+e*60,2690+e*95-e*e*2.2,-27500+e*30,420+e*150,330+e*95,.62-e*.028);for(let e=0;e<46;e++){let e=s()*1.1-.62;d(Math.sin(e)*21500+(s()-.5)*2500,780+s()*420,-Math.cos(e)*19500,3600+s()*5200,420+s()*420,.4+s()*.28)}let f=(t,r)=>{let i=t.length;e.add(b3(i-1,6,(e,n)=>{let[a,o,s,c]=t[Math.round(e*(i-1))],l=n*4.2*r,u=Math.sin(Math.PI*n)*(.45+.75*p3(a*.23,o*.23,3));return[a+s*l+(f3(a*.4,o*.4)-.5)*.5,u-.03,o+c*l]},n))};n.side=2;let p=(e,t,n,r,i,a,o)=>{let s=Math.hypot(n-e,r-t),c=Math.max(2,Math.round(s/3));f(Array.from({length:c+1},(o,s)=>[u3(e,n,s/c),u3(t,r,s/c),i,a]),o)};p(s3.x-32,1400,s3.x-32,-2600,-1,0,1),p(s3.x+32,1400,s3.x+32,16,1,0,1),p(s3.x+32,-16,s3.x+32,-2600,1,0,1),p(-176,14,-68,14,0,1,1),p(-176,-14,-68,-14,0,-1,1),p(68,60,68,-68,1,0,1),p(-68,60,68,60,0,1,1),p(-68,60,-68,15,-1,0,1),p(-68,-15,-68,-68,-1,0,1);{let t=g(256,256,e=>{e.clearRect(0,0,256,256),e.fillStyle=`rgba(205,205,198,.86)`,e.font=`700 236px "Russo One"`,e.textAlign=`center`,e.fillText(`36`,128,214),e.globalCompositeOperation=`destination-out`,k(e,256,256,60,.5,`0,0,0`,40)}),n=new H(new wt(17,13),new ar({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,roughness:.9}));n.rotation.x=-Math.PI/2,n.position.set(s3.x,.03,s3.z0-56),e.add(n)}let m=this.lights=new oa;m.u.uFogD.value=6e-5,m.u.uMin.value=.45;let h=new z;e.add(h);for(let e=s3.z0;e>=s3.z1;e-=50)for(let t of[-1,1]){let n=s3.x+t*31;P(.05,.07,.5,i,n,.25,e,h,8),m.add(n,.55,e,1.7,[13,10,5.4])}for(let e=-9;e<=9;e++)m.add(s3.x+e*3,.3,s3.z0+3,1.9,[1.2,14,4]);for(let e=60;e<=900;e+=60){let t=s3.z0+e,n=Math.max(0,h3(s3.x,t))+1.2;for(let r of e===300||e===600?[-15,-10,-5,0,5,10,15]:[-1.2,0,1.2])P(.05,.06,1.4,a,s3.x+r,n-.7,t,h,6),m.add(s3.x+r,n,t,2.6,[18,16,12])}this.papi=[2.4,2.8,3.2,3.6].map((t,n)=>{let r=s3.x-46-n*7;F(1.1,.5,.8,a,r,.6,s3.aim,h);let i=new Sn({fog:!1}),o=new H(new _r(1,10,8),i);return o.position.set(r,.75,s3.aim+.5),e.add(o),{a:t/57.2958,m:i,o}});let v=(()=>{let e=[],t=new V(`#1b2a20`),n=new V(`#c9d4de`),r=(r,i)=>{r=r.toNonIndexed();let a=r.attributes.position,o=new Float32Array(a.count*3),s=new V;r.computeVertexNormals();let c=r.attributes.normal;for(let e=0;e<a.count;e++)s.copy(i?t:new V(`#2c2320`)),i&&s.lerp(n,l3(.25,.75,c.getY(e))*.75*(.4+.6*d3(e,3))),s.toArray(o,e*3);r.setAttribute(`color`,new ni(o,3)),r.deleteAttribute(`uv`),e.push(r)};for(let e=0;e<6;e++){let t=new or(.235-e*.034,.27,9,1,!0),n=t.attributes.position;for(let t=0;t<n.count;t++)if(n.getY(t)<0){let r=.75+.5*d3(t,e+5);n.setX(t,n.getX(t)*r),n.setZ(t,n.getZ(t)*r),n.setY(t,n.getY(t)-.05*d3(t,e))}t.translate(0,.24+e*.138,0),r(t,1)}let i=new Ce(.012,.022,.3,6);return i.translate(0,.1,0),r(i,0),ee(e)})(),b=(t,n,r)=>{let i=new ot(t,n,r.length),a=new ii,o=new en,s=new I(0,1,0);return r.forEach(([e,t,n,r,c=r],l)=>i.setMatrixAt(l,a.compose(new I(e,t,n),o.setFromAxisAngle(s,d3(l,77)*6.28),new I(c,r,c)))),i.frustumCulled=!1,e.add(i),i},S=new ar({vertexColors:!0,roughness:.95,side:2,envMapIntensity:.6});{let e=[];for(let t=s3.z0-25;t>s3.z1;t-=50)for(let n of[-1,1])e.push([s3.x+n*34.5,.3,t,1.5+.4*s()]);b(v,S,e)}let T=[],E=[],D=(e,t)=>Math.abs(e-s3.x)>85&&!(e>-200&&e<190&&t>-260&&t<120)&&!(Math.abs(e-s3.x)<130&&t>1300);for(let e=0;e<26e3&&E.length<5200;e++){let e=s()*6.28,t=120+s()**1.6*3300,n=-60+Math.cos(e)*t,r=-500+Math.sin(e)*t*1.15,i=h3(n,r);i<-1||!D(n,r)||p3(n*.0042+4,r*.0042+4,4)<.46+.1*s()||(s()<.3?T:E).push([n,i-.15,r,5+6*s()])}for(let e=0;e<130;e++){let e=100+s()*90,t=-230+s()*330;(Math.abs(t+95)>75||e>165)&&T.push([e,-.1,t,6+6*s()])}b(v,S,T.map(([e,t,n,r])=>[e,t,n,r*1.35,r*1.15]));{let e=g(256,256,e=>{e.clearRect(0,0,256,256);let t=(n,r,i,a,o)=>{let c=n+Math.cos(i)*a,l=r+Math.sin(i)*a;if(e.strokeStyle=o>2.4?`#a59d92`:`#5a4c44`,e.lineWidth=o,e.beginPath(),e.moveTo(n,r),e.lineTo(c,l),e.stroke(),a>7)for(let e=0;e<(o>3?3:2);e++)t(c,l,i+(s()-.5)*1.35,a*(.66+.2*s()),o*.66)};for(let e of[-.2,.06,.25])t(128,254,-1.57+e,54+s()*14,7)}),t=new wt(1,1),n=t.clone().rotateY(Math.PI/2);t.translate(0,.5,0),n.translate(0,.5,0),e.anisotropy=4;let r=ee([t,n]),i=r.attributes.normal;for(let e=0;e<i.count;e++)i.setXYZ(e,0,1,0);b(r,new ar({map:e,alphaTest:.3,roughness:1,side:2,envMapIntensity:.5}),E)}{let t=(t,n,r,a,o,s,c,l)=>{let u=Math.atan2(r-t,a-n);P(.14,.26,17,i,t,8.5,n,h,10);let d=new z;d.position.set(t,17,n),d.rotation.y=u,h.add(d),F(3,.9,.16,i,0,0,0,d);for(let e of[-1.1,-.37,.37,1.1]){let t=P(.27,.27,.08,x(o[0]*9,o[1]*9,o[2]*9),e,0,.13,d,18);t.rotation.x=1.5708,t.castShadow=!1}m.add(t+Math.sin(u)*.5,17,n+Math.cos(u)*.5,6,o.map(e=>e*1.8));let f=new dt(new V(...o),s,190,c,.75,1.6);f.position.set(t+Math.sin(u)*.4,17,n+Math.cos(u)*.4),f.target.position.set(r,0,a),e.add(f,f.target),l&&(f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.camera.near=4,f.shadow.camera.far=70,f.shadow.bias=-.0012,f.shadow.normalBias=.07,f.shadow.radius=4)},n=[.7,.9,1],r=[1,.56,.22];t(-27,-34,-3,-12,n,330,.56,1),t(30,30,6,4,r,300,.5,0),t(64,-34,86,-4,r,260,.6,0)}e.add(m.build());let O=new z;e.add(O);let A=(e,t,r,a,o)=>{let s=new z;s.position.set(e,0,t),s.rotation.y=o,O.add(s);let c=(e,t,n,r,i=26)=>{let o=b3(i,10,(t,i)=>{let o=u3(n,r,t);return[Math.cos(o)*e,Math.sin(o)*e*.82,u3(-a/2,a/2,i)]},t);o.castShadow=!0,s.add(o)};c(r,w(`#5c635f`,.65,.3,{side:2}),0,Math.PI),c(r+.32,n,.55,Math.PI-.55);for(let e=0;e<=12;e++){let t=u3(-a/2,a/2,e/12),n=new H(new xt(r+.05,.09,5,26,Math.PI),i);n.scale.y=.82,n.position.z=t,s.add(n)}let l=new tt;l.absarc(0,0,r-.1,0,Math.PI);let u=new H(new Ee(l,30),w(`#3d4a44`,.8,.1,{side:2}));u.scale.y=.82,u.position.z=-a/2+.6,s.add(u);let d=u.clone();d.position.z=a/2-.6,s.add(d);for(let e=-3;e<=3;e++)F(.16,r*.75,.16,i,e*r*.23,r*.375,-a/2+.5,s);for(let e of[-1,1])F(1.4,1.1,a,n,e*(r+.4),.35,0,s)};A(104,-62,13,40,Math.PI/2),A(104,-100,13,40,Math.PI/2);{let e=g(512,256,(e,t,n)=>{e.fillStyle=`#7b746a`,e.fillRect(0,0,t,n);for(let r=0;r<n;r+=8)for(let n=-(r/8%2)*10;n<t;n+=20)e.fillStyle=`rgba(${s()<.5?`40,30,24`:`190,180,165`},${s()*.16})`,e.fillRect(n,r,19,7);for(let t=0;t<2;t++)for(let n=0;n<8;n++)e.fillStyle=`#b9b2a4`,e.fillRect(20+n*62,34+t*112,40,60),e.fillStyle=s()<.4?`#c9a566`:`#1d262c`,e.fillRect(24+n*62,38+t*112,32,52),e.fillStyle=`#b9b2a4`,e.fillRect(38+n*62,38+t*112,3,52);k(e,t,n,20,.2,`30,24,18`,90)}),t=new ar({map:e,roughness:.92}),o=(e,i,a,o,s,c)=>{let l=new z;return l.position.set(e,0,i),l.rotation.y=c,O.add(l),F(a,o,s,t,0,o/2,0,l),F(a+.7,.35,s+.7,r,0,o+.1,0,l),F(a+.5,.4,s+.5,n,0,o+.42,0,l),l};o(92,22,22,7,11,-Math.PI/2),o(100,52,14,4,9,-Math.PI/2),o(-40,92,26,7,11,0);let c=o(86,2,8,13,8,0);F(9.4,2.6,9.4,w(`#0f1a1f`,.08,.5),0,14.8,0,c),F(10.2,.4,10.2,r,0,16.3,0,c),F(10,.35,10,n,0,16.65,0,c);for(let[e,t]of[[-4.6,-4.6],[4.6,-4.6],[4.6,4.6],[-4.6,4.6]])F(.22,2.6,.22,r,e,14.8,t,c);this.radar=new z,this.radar.position.set(0,18.3,0),c.add(this.radar),F(5.4,1.1,.25,a,0,.4,0,this.radar),y([0,-1.6,0],[0,.2,0],.12,i,this.radar),P(.7,1,21,w(`#6a4a3c`,.9),122,10.5,40,O,18),this.chim=[122,21.5,40]}{let t=g(1024,128,(e,t,n)=>{e.fillStyle=`#7d1814`,e.fillRect(0,0,t,n),e.fillStyle=`#e4dcc6`,e.font=`700 74px Oswald`,e.textAlign=`center`,e.fillText(`НЕБО РОДИНЫ НА ЗАМКЕ`,t/2,92),_(e,t,n,1500,.2)}),n=new H(new wt(17,2.1),new ar({map:t,roughness:.8}));n.position.set(86.2,8.4,22),n.rotation.y=-Math.PI/2,e.add(n)}let j=na();for(let[t,n,r]of[[44,40,-2.2],[44,22,-2.2],[44,4,-2.2]]){let i=j.clone();i.position.set(t+4,0,n),i.rotation.y=r,e.add(i)}{let t=aa(`fire`);t.position.set(17,0,22),t.rotation.y=-.5,e.add(t);let n=aa(`van`);n.position.set(-30,0,26),n.rotation.y=2.5,e.add(n)}this.car=x3(),this.car.position.set(c3.x,0,c3.z),this.car.rotation.y=c3.r,e.add(this.car);for(let e=0;e<26;e++){let t=-60+e*5;Math.abs(t-2)<8||P(.05,.05,2.2,i,78,1.1,t,O,6)}C(h),C(O,[this.radar]),C(this.radar);let M=(t,n,r,i,a)=>{let o=new _a(t,60+this.people.length);return o.position.set(n,.015,r),o.rotation.y=i,o.play(a,.01),o.tick(0,0),e.add(o),this.people.push(o),o};this.people=[],this.chief=M(`officer`,-9.6,-15.6,-2.4,va(4)),M(`guard`,-21.6,-17.8,-1.4,pa(2)),M(`guard`,13,-24,2.4,pa(5)),M(`tech`,4.6,-17.2,1.15,ma(3)),M(`tech`,-8.4,6.5,-1.2,ma(8)),M(`tech`,11.6,13.5,.9,ha(2)),M(`tech`,12.4,12.4,-2.3,ha(6)),this.group.visible=!1,this.steam=new ra(150,[.05,.054,.062]),this.snow=new ra(220,[.085,.092,.108]),e.add(this.steam.mesh,this.snow.mesh);{let t=5e3,n=new Float32Array(t*3),r=new Float32Array(t);for(let e=0;e<t;e++)n.set([s(),s()**3,s()],e*3),r[e]=s();let i=new di;i.setAttribute(`position`,new ni(n,3)),i.setAttribute(`s`,new ni(r,1)),this.drift=new Ci(i,new Et({transparent:!0,depthWrite:!1,uniforms:{uT:this.uT,uO:{value:new I},uDay:{value:.17}},vertexShader:`attribute float s; uniform float uT; uniform vec3 uO; varying float a; void main(){ vec3 b=vec3(80.,9.,80.); vec3 q=position*b; q.x+=uT*(5.+8.*s); q.z-=uT*(1.5+2.*s); q.y+=.25*sin(uT*1.6+s*40.); vec3 w=uO+mod(q-uO,b)-b*.5; w.y=mod(q.y,9.); vec4 p=viewMatrix*vec4(w,1.); float d=-p.z; a=(.35+.65*s)*smoothstep(40.,8.,d)*smoothstep(.4,1.6,d)*exp(-w.y*.55); gl_PointSize=clamp(20.*(.4+s)/d,1.,6.); gl_Position=projectionMatrix*p; }`,fragmentShader:`varying float a; uniform float uDay; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(.95,.97,1.05)*uDay,a*.55*(1.-r)*step(r,1.)); }`})),this.drift.frustumCulled=!1,e.add(this.drift)}}daylight(e){if(e!==this.dd){this.dd=e;for(let t of this.mist)t.color.setRGB(u3(.022,.74,e),u3(.031,.79,e),u3(.044,.86,e));this.drift.material.uniforms.uDay.value=u3(.17,1,e),this.steam.mesh.material.uniforms.uC.value.setRGB(u3(.05,.62,e),u3(.054,.66,e),u3(.062,.72,e)),this.snow.mesh.material.uniforms.uC.value.setRGB(u3(.085,.6,e),u3(.092,.66,e),u3(.108,.76,e))}}update(e,t,n,r,i){this.uT.value=t,this.radar.rotation.y=t*.5,this.lights.u.uK.value=r,this.drift.material.uniforms.uO.value.copy(n.position),this.drift.visible=n.position.y<60;for(let t of[this.steam,this.snow])t.mesh.material.uniforms.uK.value=r,t.update(e);for(let e of this.papi){let t=e.o.position,r=Math.hypot(n.position.x-t.x,n.position.z-t.z),i=Math.atan2(n.position.y-t.y,r),a=l3(e.a-.0012,e.a+.0012,i);e.m.color.setRGB(u3(16,11,a),u3(.7,11,a),u3(.35,11,a)),e.o.scale.setScalar(Math.max(.13,r*.0011)),e.o.visible=n.position.z>t.z}if(Math.random()<.4&&this.steam.emit(this.chim[0],this.chim[1],this.chim[2],1.6,1.5,-.5,9,.5,1.6,9),n.position.y<40&&Math.abs(n.position.x)<120&&Math.abs(n.position.z)<120){let i=81e4/r;for(let r of this.people)r.tick(e,t,n,i)}}},C3=(e,t,n)=>(n=Math.max(0,Math.min(1,(n-e)/(t-e))))*n*(3-2*n),w3=new I(0,.5,17.45),T3=20,E3=4.15,e6=9,t6=13,n6=(e,t,n,r=.11)=>{let i=[],a=[],o=[],s=n*5;for(let t=0;t<=16;t++)for(let c=0;c<=s;c++){let l=c/s*Math.PI*2,u=r+(1.48-r)*t/16,d=Math.abs(Math.sin(l*n/2)),f=e*Math.sin(u)*(.955+.075*d*Math.sin(u));if(i.push(Math.cos(l)*f,Math.sin(l)*f,e*.86*Math.cos(u)+e*.05*d*Math.sin(u*2)),a.push(c/s*n/4,t/16),c<s&&t<16){let e=t*(s+1)+c;o.push(e,e+s+1,e+1,e+1,e+s+1,e+s+2)}}let c=new di;c.setAttribute(`position`,new B(i,3)),c.setAttribute(`uv`,new B(a,2)),c.setIndex(o),c.computeVertexNormals();let l=new H(c,t);return l.castShadow=!0,l},r6=class{constructor(){let e=g(512,512,(e,t,n)=>{e.clearRect(0,0,t,n);for(let r=0;r<13;r++){let i=r*n/13;for(let a=0;a<4;a++)e.fillStyle=(a+ +(r>8))%2?`#d8571c`:`#e6dfcf`,e.fillRect(a*t/4,i+(r?5:0),t/4+1,n/13-(r?5:0))}for(let r=0;r<8;r++)e.fillStyle=`rgba(120,110,96,.9)`,e.fillRect(r*t/8-2,0,4,n);e.globalCompositeOperation=`source-atop`,k(e,t,n,30,.22,`40,34,30`,160),_(e,t,n,6e3,.12)});e.wrapS=ur,this.mat=new ar({map:e,emissiveMap:e,emissive:`#ffffff`,emissiveIntensity:.1,alphaTest:.5,side:2,roughness:.95});let t=this.group=new z,n=w(`#cfc9b8`,.9),r=w(`#b9862a`,.85);this.group.visible=!1,this.main=new z,t.add(this.main);let i=this.can=n6(E3,this.mat,T3);this.main.add(i),i.position.z=t6;let a=[];for(let e=0;e<T3;e++){let t=e/T3*Math.PI*2,r=y([0,0,0],[Math.cos(t)*E3*.95,Math.sin(t)*E3*.95,13.3],.014,n,null,4);r.updateMatrix(),a.push(r.geometry.applyMatrix4(r.matrix))}this.lines=new H(ee(a),n),this.main.add(this.lines),this.riser=new z,t.add(this.riser);for(let e of[-1,1])y([e*.035,0,0],[e*.035,0,1],.022,r,this.riser,6);this.bag=P(.21,.21,.9,w(`#4d553c`,.95),0,0,0,t,16),this.bag.rotation.x=Math.PI/2,this.dr=n6(.75,this.mat,8,.2),t.add(this.dr),this.reset()}reset(){this.state=`in`,this.t=0,this.k=0,this.group.visible=!1,this.group.removeFromParent(),this.group.position.copy(w3),this.group.quaternion.identity(),this.group.scale.setScalar(1),this.door=0,this.free=null}open(e){return this.state===`in`&&(this.state=`out`,this.t=0,e.add(this.group),!0)}drop(e,t){return this.state===`out`&&(e.attach(this.group),this.state=`gone`,this.t=0,this.free={v:t,y:this.group.position.y},!0)}update(e,t,n){if(this.door+=((this.state===`in`?0:1)-this.door)*Math.min(1,e*7),this.state===`in`)return 0;this.t+=e;let r=this.t,i=C3(.25,1.05,r),a=20.700000000000003;if(this.group.visible=r>.2,this.state===`out`){let e=C3(1.05,2.3,r),o=Math.sin(Math.min(1,Math.max(0,(r-1.05)/1.9))*Math.PI)*.13,s=C3(4,22,n),c=this.k=e*(.35+.65*s),l=1+.022*Math.sin(t*6.1)+.015*Math.sin(t*9.7),u=(.05+.95*c+o*e)*l;this.dr.visible=r<1.5,this.dr.position.set(.2*Math.sin(t*9),.2*Math.sin(t*7),.8+a*i+1.4),this.bag.visible=r<1.15,this.bag.position.z=.5+a*i;let d=Math.max(.02,i);return this.riser.scale.z=e6*d,this.main.visible=r>.75,this.main.position.z=e6*d,this.main.scale.set(u,u,d),this.can.scale.z=1+1.3*(1-c),this.group.rotation.set(.018*Math.sin(t*1.9)+.012*Math.sin(t*4.3)+.145*(1-s)*e,.035*Math.sin(t*1.3+1)+.014*Math.sin(t*3.7),.06*Math.sin(t*.9)),95*c*c}let o=this.free;o.v*=Math.exp(-e*1.6),this.group.position.z-=o.v*e;let s=Math.exp(-r*.9);return this.main.scale.set(.25+.75*s+.3*(1-s),.1+.9*s,1),this.group.position.y+=(.35-this.group.position.y)*Math.min(1,e*1.1),this.group.rotation.x*=Math.exp(-e),this.can.scale.z=1+.5*(1-s),this.can.rotation.x=.5*(1-s),0}},i6=(e,t,n)=>Math.max(t,Math.min(n,e)),a6=(e,t,n)=>(n=i6((n-e)/(t-e),0,1))*n*(3-2*n),o6=(e,t,n)=>new I(e,t,n),s6=Math.tan(3/57.2958),c6=new V(.005,.0072,.0118),l6=new V(.3,.38,.5),u6=class{constructor(e){this.g=e,this.on=!1,this.tries=0,this.chute=new r6,this.look=0}get h(){return this.g.f.alt-4}descend(e){let t=this.g,n=t.f;this.down||(this.down=!0,t.warp=Math.min(t.warp,16),t.msg(`Slowing down for the landing strip`,7),t.audio.jolt(.5)),n.ap&&(n.thr=0),(n.mode===2&&n.M<5||n.mode===1&&n.M<2.6)&&(n.mode--,t.audio.jolt(.6),t.shake=1);let r=7e4+850*n.fuel+200*n.ker;n.brk=i6(((n.v**2-9e4)/(2e3*Math.max(25,e-120))*r/Math.max(1,n.q*550)-.02)/.08,0,7),t.ab&&(n.brk=Math.max(n.brk,n.most)),!this.going&&(e<120||n.v<335&&(!n.out||e<260))&&this.begin()}build(){let e=this.g;if(this.kam)return;let t=this.kam=new S3;e.logfix(t.group),e.near.add(t.group),this.fog=new bt(c6.clone(),235e-7),this.chute.mat.envMapIntensity=.8}begin(e){let t=this.g;this.going||(this.nw=0,this.going=!0,t.warp=1,t.fade(1,e?.8:1.6),setTimeout(()=>{this.build(),this.place(),setTimeout(()=>{t.fade(0,2.2),this.going=!1,setTimeout(()=>this.on&&t.say(e?`l5`:`l1`),1800)},500)},e?900:1800))}place(){let e=this.g,t=e.f,n=s3.z0+10600,r=s3.x-330;this.on=!0,this.ripT=0,this.tries++,this.at=!0,this.air=!0,this.armed=!1,this.out=!1,this.stop=0,this.td=null,this.heat=this.max=0,this.chute.reset(),this.chute.state=t.noChute?`gone`:`in`,e.dead=!1;let i=t.out&&!t.lights;t.out&&!i&&(t.lights--,t.out=!1),e.phase=`land`,e.kam=!0,e.radar=!1,e.sam.lock=0,e.pip=!1,e.mapOpen(!1),Object.assign(t,{x:r,z:n,alt:589,hdg:.02,gam:-.03,gamCmd:-.03,pitch:.02,roll:0,v:132,thr:.16,mode:0,run:1,run2:1,spool:1,spool2:1,ker:Math.max(t.ker,16),fuel:Math.min(t.fuel,40),gear:0,ground:!1,landed:!1,brake:!1,ap:!1,brk:0,crashed:null,T:140,form:null,hold:null,chute:0,td:null,mu:.11,fine:.42,cl0:.13,rwy:{x:s3.x,w:s3.w+1,z0:s3.z0+25,z1:s3.z1-120},floor:h3,land:(e,t)=>this.beam(e,t),lat:ff.lat-n/111200,lon:ff.lon+r/66600}),i&&(Object.assign(t,{alt:1154,v:150,thr:0,run:0,run2:0,spool:0,spool2:0,gam:-.06,gamCmd:-.06}),this.at=this.air=!1),t.noBrake&&(this.air=!1),e.plane.snap=!0,e.plane.gearT=0,e.stage0=0,e.canopy=0,e.world.setMode(`high`),e.field.group.visible=!1,this.kam.group.visible=!0,e.near.fog=this.fog,e.near.environment=e.envH,e.sun.castShadow=!0,e.hemi.color.set(`#9dbbe6`),e.hemi.groundColor.set(`#c3d0e2`),e.cam.far=12e4,e.setView(`cockpit`)}dist(){return this.g.f.z-s3.aim}beam(e,t){let n=this.dist()*s6-this.h,r=t.x-s3.x;t.gamCmd=i6(-.0524+n*.0011,-.13,.03);let i=i6(rp(i6(-r*.0011,-.3,.3)-t.hdg)*1.7,-.42,.42);t.bank(i6((i-t.roll)*1.4,-.22,.22),e),this.h<35&&(t.ap=!1,this.g.audio.ping(),this.g.msg(`Ease the nose up <kbd>S</kbd>`,4))}pull(){let e=this.g,t=e.f,n=this.chute;if(!this.on)return e.harm.chute();if(n.state===`in`&&t.v>108)n.open(e.plane.body),this.snatch=!0,this.ripT=1.3;else if(n.state===`out`)n.t>2&&n.drop(e.near,t.v)&&(e.audio.clunk(),e.audio.whoosh(.35),this.out=!1);else{if(n.state===`in`&&!t.ground&&this.h<40)return this.armed=!this.armed,e.audio.clunk();if(n.state!==`in`)return e.audio.deny();e.audio.clunk(),e.audio.hydraulics(!0),n.open(e.plane.body),this.out=!0,this.snatch=!1}}brakes(){let e=this.g,t=e.f;if(t.noBrake)return e.audio.deny();if(this.on)return this.air=!this.air,e.audio.hydraulics(this.air);if(this.going||t.form||e.tank.on&&e.tank.state!==`leave`||e.secret.lost||![`climb`,`cruise`,`egress`].includes(e.phase))return e.audio.deny();e.ab=!e.ab,e.audio.hydraulics(e.ab),e.ab?(t.thr=0,setTimeout(()=>e.ab&&e.audio.jolt(.8),650),e.guide&&e.stores.kind===`gas`&&t.gas>0&&!t.jets&&e.msg(`Thrusters on, to slow down faster <kbd>Y</kbd>`,5)):e.audio.clunk()}airbrake(e){let t=this.g,n=t.f;if(this.on||n.ground||this.going){t.ab=n.retro=!1,this.slow=0;return}n.retro=t.ab&&n.jets,t.ab?(n.brk=Math.max(n.brk,0),n.brk+=(n.most-n.brk)*Math.min(1,e*1.7),this.owed=!0,!this.down&&!t.tank.on&&(n.mode===2&&n.M<5||n.mode===1&&n.M<2.6)&&(n.mode--,t.audio.jolt(.6),t.shake=1)):this.owed&&!this.down&&(n.brk-=Math.min(n.brk,e*1.7),n.brk<.01&&(n.brk=0,this.owed=!1));let r=i6(n.brk*n.q*44/12e4/9.81,0,1),i=Math.min(1,n.brk*4);this.slow=(this.slow||0)+((t.ab?i6(.35+r,0,1)*i:0)-(this.slow||0))*Math.min(1,e*4),this.slow>.05&&(t.shake=Math.max(t.shake||0,this.slow*(.42+.3*Math.sin(t.t*23)*Math.sin(t.t*7.1))),t.t>(this.nc||0)&&(this.nc=t.t+.7+Math.random()*.9,t.audio.creak(.25+.35*this.slow)))}update(e){let t=this.g,n=t.f,r=t.K,i=this.dist();if(this.going)return;if(this.ripT>0&&(this.ripT-=e)<=0&&this.chute.state===`out`&&(this.chute.drop(t.near,n.v),t.harm.rip()),(r.KeyR||r.KeyF||t.grab===`thr`)&&(this.at=!1),this.at&&!n.ground){let t=i6(87+(i-1200)/8e3*45,87,132);n.thr=i6(n.thr+i6((this.h<9?0:.15+n.brk*.1+(t-n.v)*.05)-n.thr,-.35*e,.35*e),0,1)}if(!n.ground&&!n.ap&&this.h<60&&(n.gamCmd=i6(n.gamCmd,n.gam-.03,n.gam+.014)),t.guide&&!n.ground&&this.h<26&&(n.gamCmd=Math.min(n.gamCmd,-.015-this.h*.0016)),n.brk+=((this.air&&!n.ground?.8:0)-n.brk)*Math.min(1,e*1.6),n.ground||(n.gear<.5&&this.h<(n.torn?420:260)&&t.t>(this.nw||0)&&(this.nw=t.t+(n.torn?99:3),t.audio.alarm(),t.msg(n.torn?`No wheels. Belly landing: touch down gently`:`Landing gear <kbd>G</kbd>`,n.torn?6:3)),(n.z<s3.z1+700&&this.h>8||n.z>26e3||Math.abs(n.x-s3.x)>9e3||n.z<s3.z0-2300&&this.h>40)&&(t.msg(`Going round`,4),this.begin(!0))),n.landed&&!this.td){this.td={...n.td,v0:n.td.v,tries:this.tries};let e=n.td.sink;this.at&&(n.thr=0),t.audio.jolt(i6(.35+e*.22,.4,1.5)),t.audio.boom?.call&&e>3.2&&t.audio.boom(),t.shake=Math.max(t.shake||0,.5+e*.35),this.puff=.5,this.armed&&(this.armed=!1,this.pull()),setTimeout(()=>this.on&&t.say(`l2`),700)}n.ground&&(this.at&&(n.thr=0),n.v<.8&&n.landed&&(this.stop+=e,this.stop>1.4&&this.finish()));let a=this.chute.update(e,t.t,n.v);n.chute=a,this.out&&a>25&&!this.snatch&&(this.snatch=!0,t.audio.jolt(1.1),t.shake=Math.max(t.shake||0,1.5)),this.out&&n.v<7&&(this.chute.drop(t.near,n.v),this.out=!1,this.dropped=!0)}hard(e){let t=this.g,n=t.f,r=n.ground&&!t.dead&&(t.K.KeyB||t.down===`brake`),i=n.v;this.hb=r?(this.hb||0)+e:0;let a=this.hb>.3&&i>1.5;a&&(n.brake=!0),a&&!this.was&&(t.audio.hydraulics(!1),t.audio.jolt(.5)),this.was=a,this.max=(this.max||0)+(+!!a-(this.max||0))*Math.min(1,e*(a?5:7));let o=this.max,s=1-.45*a6(.8,1.1,this.heat=i6((this.heat||0)+(n.brake&&n.ground?i*i*(72e-7+165e-7*o):0)*e-(this.heat||0)*e*.01,0,1.15));if(n.bite=1+Math.min(1.4,.56/n.mu-1)*o*s,this.dive=o*Math.min(1,i/14)*(.9+.1*Math.sin(t.t*31)),o>.3&&i>6){t.shake=Math.max(t.shake||0,.22+.3*o*Math.abs(Math.sin(t.t*19))),t.t>(this.nq||0)&&(this.nq=t.t+.5+Math.random()*.4,t.audio.creak(.22+.2*o));let e=t.kam?this.kam.steam:t.field.vapor,r=n.z+6.5;for(let t=0;t<5;t++){let t=Math.random()<.5?-1:1;e.emit(n.x+t*3.2+(Math.random()-.5)*.8,.35,r+Math.random()*6,t*(.4+Math.random()),.9+Math.random()*1.2,i*-.62,1.8+Math.random()*1.2,.62*Math.min(1,i/26),.8,5.5)}}}get need(){let e=this.g.f;return e.ground?this.chute.state===`in`&&e.v>25?`chute`:e.brake?null:`brake`:e.gear<.5&&!e.torn&&this.dist()<9800?`gear`:null}get hint(){let e=this.g.f,t=this.dist(),n=this.h-t*s6,r=e.x-s3.x,i=rp(e.hdg+r*.0011);if(e.ground)return this.chute.state===`in`&&e.v>25?`Brake chute <kbd>T</kbd>`:this.heat>.85?`Brakes are fading. Ease off <kbd>B</kbd>`:this.max>.5?`Maximum braking`:e.brake?e.v>25?`Hold <kbd>B</kbd> to brake harder`:`Hold the centreline <kbd>A</kbd><kbd>D</kbd>`:`Wheel brakes <kbd>B</kbd> Hold it for maximum`;if(t>9800&&this.g.dump.spare&&e.fuel+e.bor>20)return this.g.dump.on?`Dumping fuel`:`Heavy. Dump fuel <kbd>L</kbd>`;if(e.gear<.5&&!e.torn&&t<9800)return`Gear down <kbd>G</kbd>`;if(this.h<22)return`Ease the nose up <kbd>S</kbd>`;if(Math.abs(i)>.05&&t>500)return i>0?`Bank left <kbd>A</kbd>`:`Bank right <kbd>D</kbd>`;let a=Math.max(9,t*.009);return n>a?`Too high. Nose down <kbd>W</kbd>`:n<-a?`Too low. Nose up <kbd>S</kbd>`:`On the beam. Hold it there`}finish(e){if(this.going)return;this.going=!0;let t=this.g;this.skipped=!!e,t.fade(1,1.4),setTimeout(()=>{this.on=!1,this.going=!1,t.f.belly?t.debrief():this.unboard()},1700)}unboard(){let e=this.g,t=e.f,n=this.kam,r=e.field,i=r.pilot,a=e.plane,o=n.group;document.pointerLockElement&&document.exitPointerLock(),this.chute.reset(),this.chute.state=`spent`,this.chute.group.removeFromParent(),this.chute.door=1,e.near.fog=this.fog,Object.assign(t,{x:0,z:0,alt:4,hdg:0,roll:0,pitch:0,gam:0,v:0,thr:0,run:0,run2:0,spool:.25,spool2:.25,ground:!0,brake:!0,gear:1,brk:0,chute:0,T:90,lat:ff.lat,lon:ff.lon,mode:0,ap:!1}),a.snap=!0,a.gearT=1,o.add(r.ladder,i,r.techs[2],r.techs[3]),r.haul(-1),r.ladder.visible=!0,r.hose.visible=r.cooler.visible=!1,e.phase=`unboard`,e.cockpit.wall=0,e.view=`cine`,e.cine(!0),e.canopy=0,a.canopyT=0,e.power=.35;let s=e.lookAt;this.t0=e.t;let c=99,l=t=>{r.pilotClimb(t);let n=Math.ceil(t-.26);n<c&&(c=n,n>0&&n<17&&e.audio.rung())};e.run([{d:6.5,fov:34,on:()=>{i.visible=!1,r.fold(1),r.drive(8),e.fade(0,2)},cam:e=>s(o6(-25+e*5,1.9+e*1.1,21-e*7),o6(.5,3.9,-3-e*3))},{d:5,fov:60,on:()=>{e.seatPov=!0,e.audio.rails(4.8)},cam:t=>{a.canopyT=.62*a6(.1,1.05,t),e.cockpitCam(-.05+.16*t,-.2+.06*t)}},{d:4.2,fov:42,on:()=>{e.seatPov=!1,r.pilotSit(0,t.alt+N.y+a.rise-.8,N.z+.12),i.visible=!0,e.audio.rails(3.8)},cam:(t,n)=>{r.drive(8*(1-a6(.02,.96,t)),n),a.canopyT=.6+.4*a6(0,.8,t),e.canopy=a.canopyT,s(o6(4.4-t*.6,6.7-t*.3,-8.6-t*.5),o6(-.1,4.75,-13.2))}},{d:11.8,fov:40,on:()=>{e.canopy=1,r.drive(0),e.audio.hydraulics(!0)},cam:(e,n)=>{r.fold(1-i6(n/1.1,0,1)),n<5.6?r.pilotEnter(1-Math.max(0,n-1)/4.6,0,t.alt+N.y+a.rise-.8,N.z+.12):l(17-(n-5.6)*1.637);let o=i.position;s(o6(-10.4+e*.4,4.6-e*1.4,-4.4),o6(o.x+.3,o.y+.95,-12.05))}},{d:4.2,fov:38,cam:(e,t)=>{l(Math.max(.02,6.85-t*1.7));let n=i.position;s(o6(-10.6-e*.4,1.45,-6.2-e*.6),o6(n.x+.5,n.y+1.15,-12.4))}}],t=>{let n=()=>{i.visible=!1,e.seatPov=!1,e.canopy=1,a.canopyT=1,e.cine(!1),Object.assign(e.walk,{x:-6.6,z:-12.4,yaw:.86,pitch:.04,vx:0,vz:0}),e.phase=`out`,e.view=`walk`,this.t0=e.t,e.say(`l3`),e.caps(`W A S D`,12)};if(!t)return n();e.fade(1,.01),setTimeout(()=>{n(),e.fade(0,1)},200)})}walking(){let e=this.g,t=e.walk;e.t-this.t0>9&&!this.told&&(this.told=!0,e.msg(`Walk around the aircraft`,7)),!this.going&&e.t-this.t0>3&&Math.hypot(t.x-c3.x,t.z-c3.z)<2.7&&(this.going=!0,e.audio.clunk(),e.fade(1,1.6),setTimeout(()=>{this.going=!1,e.debrief()},1900))}frame(e,t,n,r){let i=this.g,a=i.f,o=this.kam;o.update(e,t,n,r,a);{let e=Math.max(0,Math.min(1,(i.world.sunLocal.y+.14)/.24)),t=e*e*(3-2*e);this.fog.color.copy(c6).lerp(l6,t),o.daylight(t)}if(!this.on&&this.chute.state===`gone`&&this.chute.update(e,t,0),i.plane.mech.parachute(this.chute.door,this.chute.state===`in`),this.look+=(+(i.phase===`land`&&!(a.ground&&a.v<40))-this.look)*Math.min(1,e*1.5),[`unboard`,`out`].includes(i.phase)){let a=i.field.pilot;for(let o of[a,i.field.techs[2],i.field.techs[3]])o.visible&&o.tick(e,t,n,81e4/r);let s=t-(this.t0??t);if(Math.random()<.5*Math.exp(-Math.max(0,s-30)/60)){let e=-18+Math.random()*30,t=Math.random()<.5?-1:1,n=.9+Math.max(0,e+15)*.22;o.steam.emit(t*n*Math.random(),4.5,e,.5,.35,-.1,3,.1,.3,1.8)}}if(a.ground&&a.v>12&&i.phase===`land`){let t=this.puff>0?6:a.v>30?2:1;this.puff=Math.max(0,(this.puff||0)-e);for(let e=0;e<t;e++){let e=Math.random()<.5?-1:1;o.snow.emit(a.x+e*3.2+(Math.random()-.5),.4,a.z+6+Math.random()*3,e*(1+Math.random()*3),.8+Math.random()*1.6,-a.v*.35,1.8+Math.random(),.34*Math.min(1,a.v/45),1,7)}}}rate(){let e=this.td;return e?e.sink<1.3?`greaser`:e.sink<2.6?`good`:e.sink<4?`firm`:`hard`:``}rows(){let e=this.td;return this.skipped||!e?[]:[[`Touchdown`,`${e.sink.toFixed(1)} m/s, ${this.rate()}`],[`Off the centreline`,`${Math.abs(e.x).toFixed(0)} m, at ${Math.round(e.v*3.6)} km/h${e.tries>1?`, attempt ${e.tries}`:``}`]]}crt(e,t){let n=this.g.f,r=(t,n,r,i=24,a=`left`,o=`#66ff9a`)=>{e.fillStyle=o,e.font=i+`px "PT Mono"`,e.textAlign=a,e.fillText(t,n,r)},i=Math.max(1,this.dist()),a=i6((this.h-i*s6)/(Math.max(i,700)*.0122),-1.15,1.15),o=i6((n.x-s3.x)/(Math.max(i+3200,3200)*.035),-1.15,1.15),s=n.v*Math.sin(n.gam);if(r(`PIER 36`,14,30,27),r(n.ground?`ON GROUND`:i<1e3?`${Math.round(i/10)*10} m`:`${(i/1e3).toFixed(1)} km`,498,30,27,`right`),n.ground){r(`${Math.round(n.v*3.6)}`,256,190,96,`center`),r(`km/h`,256,226,28,`center`);let e=Math.max(0,n.z-s3.z1);r(`RUNWAY LEFT ${Math.round(e/50)*50} m`,256,290,28,`center`,e<900&&n.v>35?`#ff8a6a`:`#66ff9a`),r(this.chute.state===`out`?`CHUTE OUT`:this.chute.state===`in`?`CHUTE READY`:`CHUTE GONE`,14,386,25),r(this.heat>.85?`BRAKES HOT`:this.max>.5?`BRAKES MAX`:n.brake?`BRAKES ON`:`BRAKES OFF`,498,386,25,`right`,this.heat>.85?`#ff8a6a`:this.max>.5?`#ffd36a`:`#66ff9a`)}else{e.strokeStyle=`#66ff9a`,e.lineWidth=1.6,e.strokeRect(128,78,256,256);for(let t=-2;t<=2;t++)t&&(e.beginPath(),e.arc(256+t*52,206,4,0,7),e.stroke(),e.beginPath(),e.arc(256,206+t*52,4,0,7),e.stroke());e.beginPath(),e.arc(256,206,11,0,7),e.stroke(),e.strokeStyle=Math.abs(a)<.35&&Math.abs(o)<.35?`#66ff9a`:`#ffd36a`,e.lineWidth=5,e.beginPath(),e.moveTo(256-o*104,88),e.lineTo(256-o*104,324),e.moveTo(138,206+a*104),e.lineTo(374,206+a*104),e.stroke(),r(`HEIGHT`,14,116,20),r(Math.round(this.h)+` m`,14,150,32),r(`SINK`,14,226,20),r(Math.max(0,-s).toFixed(1),14,260,32,`left`,s<-7.5?`#ff8a6a`:`#66ff9a`),r(`SPEED`,498,116,20,`right`),r(Math.round(n.v*3.6),498,150,32,`right`,n.v<76?`#ff8a6a`:`#66ff9a`),r(`km/h`,498,176,20,`right`),r(Math.abs(o)<.2?`ON LINE`:o>0?`<< LEFT`:`RIGHT >>`,256,368,24,`center`,Math.abs(o)<.2?`#66ff9a`:`#ffd36a`),r(n.ap?`AUTO`:`MANUAL`,14,386,24),r(n.gear>.5?`GEAR DOWN`:`GEAR UP`,498,386,24,`right`,n.gear>.5?`#66ff9a`:t%.6<.4?`#ff8a6a`:`#5a2a1c`)}}strip(e,t){let n=this.g.f,r=(t,n,r,i=36,a=`left`,o=`#66ff9a`)=>{e.fillStyle=o,e.font=i+`px "PT Mono"`,e.textAlign=a,e.fillText(t,n,r)},i=e=>24+i6((e-230)/330,0,1)*976,a=n.v*3.6;e.strokeStyle=`#66ff9a`,e.lineWidth=3,e.strokeRect(24,30,976,40),e.fillStyle=`rgba(102,255,154,.45)`,e.fillRect(i(300),32,i(335)-i(300),36),e.fillStyle=`#ffe9a8`,e.fillRect(i(a)-4,16,8,68),r(`LANDING SPEED 315 km/h`,24,112,28),r(`${Math.round(a)} km/h`,1e3,112,34,`right`),r(this.at?`THROTTLE AUTO`:`THROTTLE MANUAL`,24,176),r(`THRUST ${Math.round(n.thr*100)}%`,1e3,176,36,`right`),r(this.air?`AIR BRAKE OUT`:`AIR BRAKE IN`,24,226),r(`KEROSENE ${Math.round(n.ker)}%`,1e3,226,36,`right`),r({in:`CHUTE READY`,out:`CHUTE OUT`,gone:`CHUTE GONE`,spent:`CHUTE GONE`}[this.chute.state]+(this.armed?`, ARMED`:``),24,276),r(`RUNWAY ICY`,1e3,276,36,`right`,`#ffd36a`)}},d6=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),f6=(e,t,n)=>(n=d6((n-e)/(t-e)))*n*(3-2*n),p6=(...e)=>new I(...e),m6=(e,t,n)=>e+(t-e)*n,h6=15.6,g6=[33.2,35.6],_6=23.3,v6=25.6,y6=2.1,b6=p6(.94,0,-.34).normalize(),x6=p6(.34,0,.94).normalize(),S6=[-10.4,-16.2],C6=p6(-13.65,10.42,-21.72),w6=(e,t=p6())=>t.copy(b6).multiplyScalar((27-e)*.236).addScaledVector(x6,.13).setY(1).normalize(),T6=e=>f6(h6,18.6,e)*(1-f6(g6[0]+.8,g6[1],e))/(1+((27-e)*.236)**2*1.3),E6=e=>(e.traverse(e=>e.userData.own=!0),e),eb=class{constructor(e){this.g=e,this.dark=0,this.beat=0,this.gust=0,this.n=-1,this.flip=1,this.d=p6(),this.set()}set(){let{g:e}=this,t=e.field,n=this.o=new z;n.position.set(S6[0],0,S6[1]),n.rotation.y=-1.15,t.kit.add(n);let r=g(1024,1024,(e,t,n)=>{e.fillStyle=`#434a37`,e.fillRect(0,0,t,n),k(e,t,n,46,.3,`24,26,18`,230),k(e,t,n,24,.2,`118,112,82`,170);for(let r=0;r<70;r++){let r=j()*t,i=j()*n,a=20+j()*120;e.strokeStyle=`rgba(${j()<.6?`22,22,18`:`150,150,138`},${.1+j()*.28})`,e.lineWidth=.6+j()*1.6,e.beginPath(),e.moveTo(r,i),e.lineTo(r+(j()-.5)*a,i+(j()-.5)*a),e.stroke()}for(let r=0;r<36;r++){let r=j()*t,i=j()*n,a=2+j()*7;e.fillStyle=`rgba(74,40,22,${.3+j()*.4})`,e.beginPath(),e.ellipse(r,i,a,a*(.4+j()*.6),j()*3,0,7),e.fill()}_(e,t,n,26e3,.16)},{repeat:[1,1]}),i=new ar({map:r,bumpMap:r,bumpScale:.6,roughness:.62,metalness:.25}),a=w(`#1b1c1a`,.72,.25),o=w(`#7d817d`,.38,.8),s=w(`#5c5f5b`,.5,.75),c=w(`#121213`,.96),l=w(`#0e0e0f`,.42,.05),u=w(`#7a6232`,.42,.8),d=w(`#17181a`,.82),f=w(`#6e1a15`,.55),p=new z;n.add(p);let m=(e,t,n,r,i,a,o,s=.012,c=p)=>{let l=new H(new fe(e,t,n,2,Math.min(s,e/2.1,t/2.1,n/2.1)),r);return l.position.set(i,a,o),l.castShadow=l.receiveShadow=!0,c.add(l),l},h=(e,t,n,r,i,a,o,s=20)=>{let c=P(e,t,n,r,i,a,o,p,s);return c.rotation.x=1.5708,c},v=(e,t,n=d,r=48)=>{let i=new H(new ta(new Cn(e.map(e=>p6(...e))),r,t,8),n);i.castShadow=!0,p.add(i)};for(let e of[-1,1]){m(.05,.09,1.02,a,e*.4,.4,-.02);for(let t of[-.32,.3]){let n=[[.085,-.045],[.155,-.055],[.178,-.04],[.184,0],[.178,.04],[.155,.055],[.085,.045]].map(e=>new yt(...e)),r=new H(new it(n,30),c);r.rotation.z=1.5708,r.position.set(e*.52,.184,t),r.castShadow=!0,p.add(r);let a=P(.092,.092,.05,i,e*.52,.184,t,p,22);a.rotation.z=1.5708,P(.028,.034,.1,s,e*.53,.184,t,p,12).rotation.z=1.5708;for(let n=0;n<5;n++){let r=n*1.2566;P(.007,.007,.064,s,e*.52,.184+Math.cos(r)*.058,t+Math.sin(r)*.058,p,6).rotation.z=1.5708}for(let n=0;n<3;n++)m(.035,.008,.3-n*.07,s,e*.4,.335-n*.01,t,.002)}}for(let e of[-.5,-.02,.46])m(.8,.07,.045,a,0,.395,e);for(let e of[-.32,.3])P(.017,.017,.98,s,0,.184,e,p,10).rotation.z=1.5708;for(let e of[-1,1])y([e*.3,.38,-.5],[0,.3,-1.12],.022,a,p,8);{let e=new H(new xt(.045,.012,8,22),s);e.rotation.x=1.5708,e.position.set(0,.3,-1.17),p.add(e)}for(let[e,t]of[[-.46,.52],[.46,.52],[-.46,-.54],[.46,-.54]])P(.018,.018,.4,s,e,.27,t,p,10),P(.055,.06,.014,a,e,.012,t,p,16),m(.07,.06,.06,a,e,.4,t),y([e-.05,.475,t],[e+.05,.475,t],.006,s,p);m(.96,.95,.6,i,0,.915,-.04,.018);for(let e of[-.468,.468])for(let t of[.247,-.327])m(.035,.97,.035,i,e,.915,t,.004);m(1.02,.035,.7,i,0,1.408,0,.012),m(1.03,.014,.71,d,0,1.388,0,.005),m(1.02,.012,.1,i,0,1.398,.385,.004).rotation.x=.22;for(let e of[-1,1]){for(let t=0;t<9;t++){let n=m(.012,.012,.34,a,e*.484,.62+t*.03,-.05,.003);n.rotation.z=e*.5}let t=new H(new xt(.036,.006,8,20),s);t.position.set(e*.49,1.2,-.05),t.rotation.y=1.5708,p.add(t),m(.012,.03,.06,s,e*.484,1.236,-.05,.003);for(let t of[.52,1.32])for(let n of[-.28,.2])P(.008,.008,.012,s,e*.482,t,n,p,6).rotation.z=1.5708}{let e=new z;e.position.set(-.485,.915,.262),e.rotation.y=-2.62,p.add(e),m(.93,.93,.022,i,.465,0,0,.006,e);for(let t of[-.44,.44])m(.9,.028,.018,i,.465,t,-.017,.004,e);for(let t of[.03,.9])m(.028,.9,.018,i,t,0,-.017,.004,e);for(let t of[-.25,.25])m(.03,.05,.03,s,.895,t,.02,.004,e);let t=g(640,480,(e,t,n)=>{e.fillStyle=`#b9ad86`,e.fillRect(0,0,t,n),k(e,t,n,14,.3,`90,66,34`,180),e.strokeStyle=`rgba(30,28,26,.85)`,e.lineWidth=2,e.strokeRect(18,18,t-36,n-36);for(let t=0;t<34;t++){let t=50+(j()*13|0)*42,n=70+(j()*8|0)*42;e.beginPath(),e.moveTo(t,n),e.lineTo(t+42,n),e.lineTo(t+42,n+42*(j()<.5?1:-1)),e.stroke(),j()<.5?(e.fillStyle=`#b9ad86`,e.fillRect(t+10,n-7,24,14),e.strokeRect(t+10,n-7,24,14)):(e.beginPath(),e.arc(t+42,n,11,0,7),e.stroke())}e.fillStyle=`#2a2623`,e.font=`600 24px Oswald`,e.textAlign=`center`,e.fillText(`СХЕМА СОЕДИНЕНИЙ`,t/2,50),_(e,t,n,5e3,.2)}),n=new H(new wt(.4,.3),new ar({map:t,roughness:.85}));n.position.set(.46,.12,-.0125),n.rotation.y=Math.PI,e.add(n);for(let e of[-.36,0,.36])P(.011,.011,.08,s,-.486,.915+e,.272,p,10)}let b=.9,x=1700,S=[[.7,.19],[.49,.2],[.27,.21],[0,.26]],T=g(1530,1513,(e,t,n)=>{let r=e=>(e+b/2)*x,i=e=>n-e*x,a=(t,n,a,o=20,s=`center`,c=`#b8b49e`)=>{e.fillStyle=c,e.font=`500 ${o}px Oswald`,e.textAlign=s,e.fillText(t,r(n),i(a))};e.fillStyle=`#0c0d0c`,e.fillRect(0,0,t,n);for(let[n,r]of S){let a=i(n+r-.004),o=(r-.008)*x;e.fillStyle=`#3b4038`,e.fillRect(6,a,t-12,o),e.strokeStyle=`rgba(140,146,130,.35)`,e.lineWidth=3,e.strokeRect(9,a+3,t-18,o-6);for(let n of[28,t-28])for(let t of[a+26,a+o-26]){let r=e.createRadialGradient(n,t,6,n,t,30);r.addColorStop(0,`rgba(120,124,116,.55)`),r.addColorStop(1,`rgba(120,124,116,0)`),e.fillStyle=r,e.fillRect(n-30,t-30,60,60)}}k(e,t,n,40,.26,`16,17,13`,260),k(e,t,n,14,.14,`120,112,84`,150),a(`ПРИЁМНИК`,-.3,.862,24),a(`НАСТРОЙКА`,.1,.714,19),a(`УСИЛЕНИЕ`,.24,.728,17),a(`ПОЛОСА`,.335,.728,17),a(`МГц`,-.075,.862,18),a(`ДО ПРОХОДА, МИН`,-.235,.662,20),a(`СИГНАЛ`,.06,.508,18),a(`ПИТАНИЕ`,.235,.508,18),a(`СЕТЬ`,.375,.632,17),a(`ДИНАМИК`,-.28,.286,18);for(let[e,t]of[`АНТ`,`ГЕТ`,`УПЧ`,`НЧ`,`КОНТР`].entries())a(t,-.05+e*.085,.432,17);a(`АЗИМУТ`,.01,.286,18),a(`УГОЛ МЕСТА`,.15,.286,18),a(`АНТЕННА`,.32,.286,18),a(`БЛОК ПИТАНИЯ`,-.22,.225,22);for(let[e,t]of[`5А`,`5А`,`10А`,`2А`].entries())a(t,.06+e*.058,.205,16);a(`ВЫХОД`,-.04,.028,17),a(`27 В`,.13,.028,17),a(`АНТ 1`,.24,.028,17),a(`АНТ 2`,.34,.028,17),a(`ВНИМАНИЕ! ВЫСОКОЕ НАПРЯЖЕНИЕ`,-.27,.04,18,`center`,`#a8372c`);for(let[t,n,a,o]of[[.1,.775,.05,40],[.24,.782,.031,11],[.335,.782,.031,7],[.01,.342,.034,24],[.15,.342,.034,18]]){e.strokeStyle=`rgba(190,186,164,.75)`;for(let s=0;s<o;s++){let c=2.4+s/(o-1)*4.6;e.lineWidth=s%5?1.4:2.6,e.beginPath(),e.moveTo(r(t)+Math.cos(c)*a*x,i(n)+Math.sin(c)*a*x),e.lineTo(r(t)+Math.cos(c)*(a+(s%5?.004:.007))*x,i(n)+Math.sin(c)*(a+(s%5?.004:.007))*x),e.stroke()}}{let t=r(.255),n=i(.128),o=.062*x;e.fillStyle=`#17181a`,e.fillRect(t-255,n-o/2,510,o),e.strokeStyle=`#8c8c82`,e.lineWidth=2,e.strokeRect(t-255+5,n-o/2+5,500,95.4),a(`ИЗДЕЛИЕ Р-381Т`,.255,.131,30,`center`,`#bdb9a6`),a(`№ 0412 · 1981 г.`,.255,.108,22,`center`,`#a5a190`)}for(let r=0;r<240;r++){let r=j()*n,i=j()<.5?j()*j()*50:t-j()*j()*50;e.fillStyle=`rgba(148,150,142,${j()*.5})`,e.fillRect(i,r,2+j()*9,1+j()*4)}for(let r=0;r<60;r++){e.strokeStyle=`rgba(160,160,148,${j()*.22})`,e.lineWidth=1;let r=j()*t,i=j()*n;e.beginPath(),e.moveTo(r,i),e.lineTo(r+(j()-.5)*120,i+(j()-.5)*40),e.stroke()}_(e,t,n,3e4,.14);let o=e.createLinearGradient(0,n*.7,0,n);o.addColorStop(0,`rgba(120,98,66,0)`),o.addColorStop(1,`rgba(120,98,66,.22)`),e.fillStyle=o,e.fillRect(0,n*.7,t,n*.3)}),E=.268,D=new H(new wt(b,.89),new ar({map:T,roughness:.58,metalness:.2}));D.position.set(0,.915,E),D.receiveShadow=!0,p.add(D);let O=e=>.47+e;for(let[e,t]of S)for(let n of[-1,1]){for(let r of[e+.019,e+t-.019])h(.0085,.0095,.007,s,n*.433,O(r),.271,14),F(.012,.002,.002,a,n*.433,O(r),.275,p);let r=e+t/2,i=t*.27;y([n*.408,O(r-i),.308],[n*.408,O(r+i),.308],.0055,o,p,10);for(let e of[-1,1])y([n*.408,O(r+e*i),E],[n*.408,O(r+e*i),.308],.0055,o,p,10),h(.011,.012,.006,s,n*.408,O(r+e*i),.27,14)}let A=(e,t,n,r=0)=>{h(n*1.18,n*1.25,.006,l,e,O(t),.271,30),h(n*.86,n,.022,l,e,O(t),.28500000000000003,26);for(let r=0;r<18;r++){let i=r*.349;F(.0022,.0022,.018,l,e+Math.cos(i)*n*.97,O(t)+Math.sin(i)*n*.97,.28300000000000003,p)}h(n*.62,n*.62,.002,s,e,O(t),.29700000000000004,22);let i=F(.0022,n*.8,.0015,w(`#d8d3bd`,.6),e+Math.sin(r)*n*.5,O(t)+Math.cos(r)*n*.5,.2982,p);i.rotation.z=-r},ee=(e,t,n)=>{h(.0085,.0085,.006,o,e,O(t),.271,6),y([e,O(t),.273],[e,O(t)+(n?.011:-.011),.29600000000000004],.0032,o,p,8)},M=(e,t,n)=>{h(n*1.35,n*1.35,.005,s,e,O(t),.27,4).rotation.set(1.5708,.785,0),h(n,n,.03,o,e,O(t),.28500000000000003,18),h(n*1.16,n*1.16,.014,u,e,O(t),.29400000000000004,14)},te=(e,t,n,r,i,a)=>{let o=g(256,256,(e,t,n)=>{e.fillStyle=`#cfc8ac`,e.fillRect(0,0,t,n),k(e,t,n,6,.2,`110,86,46`,120),e.translate(128,156);for(let t=0;t<=20;t++){let n=-2.36+t/20*1.58;e.strokeStyle=t/20>a?`#9a2018`:`#1c1a18`,e.lineWidth=t%5?2:4,e.beginPath(),e.moveTo(Math.cos(n)*98,Math.sin(n)*98),e.lineTo(Math.cos(n)*(t%5?86:78),Math.sin(n)*(t%5?86:78)),e.stroke()}e.fillStyle=`#1c1a18`,e.font=`500 30px Oswald`,e.textAlign=`center`,e.fillText(r,0,-26);let o=-2.36+i*1.58;e.lineWidth=3.5,e.strokeStyle=`#120f0d`,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(o)*92,Math.sin(o)*92),e.stroke(),e.fillStyle=`#17181a`,e.fillRect(-128,26,256,80)}),c=new H(new nr(n,36),new ar({map:o,roughness:.35}));c.position.set(e,O(t),.275),p.add(c);let u=new H(new xt(n*1.03,n*.13,10,40),l);u.position.set(e,O(t),.277),p.add(u);for(let r=0;r<3;r++){let i=.52+r*2.094;h(.004,.004,.004,s,e+Math.cos(i)*n*1.26,O(t)+Math.sin(i)*n*1.26,.27,8)}};{let e=g(700,200,(e,t,n)=>{e.fillStyle=`#c4bb98`,e.fillRect(0,0,t,n);let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(0,0,0,.75)`),r.addColorStop(.3,`rgba(0,0,0,0)`),r.addColorStop(.7,`rgba(0,0,0,0)`),r.addColorStop(1,`rgba(0,0,0,.75)`);for(let t=0;t<=60;t++)e.fillStyle=`#1f1c19`,e.fillRect(20+t*11,t%5?84:70,2.4,t%5?26:40),t%10==0&&(e.font=`500 30px Oswald`,e.textAlign=`center`,e.fillText(String(220+t*2),21+t*11,146));e.fillStyle=`#a02018`,e.fillRect(412,30,4,140),e.fillStyle=r,e.fillRect(0,0,t,n)}),t=new H(new wt(.24,.068),new ar({map:e,roughness:.3}));t.position.set(-.215,O(.785),.272),p.add(t);for(let e of[-1,1])m(.264,.01,.016,l,-.215,O(.785+e*.039),.274,.003),m(.01,.088,.016,l,-.215+e*.127,O(.785),.274,.003)}A(.1,.775,.037,.7),h(.0065,.0065,.024,l,.124,O(.775)+.01,.308,12),A(.24,.782,.02,-.9),A(.335,.782,.02,.3),[this.cc,this.ct]=(()=>{let e=document.createElement(`canvas`);e.width=384,e.height=200;let t=new yr(e);return t.colorSpace=Ct,t.anisotropy=8,[e.getContext(`2d`),t]})(),this.leaf=new H(new wt(.15,.078),new ar({map:this.ct,roughness:.55})),this.leaf.position.set(-.235,O(.585),.272),n.add(this.leaf);for(let e of[-1,1])m(.182,.014,.026,l,-.235,O(.585+e*.046),.278,.004),m(.014,.106,.026,l,-.235+e*.083,O(.585),.278,.004);m(.19,.006,.055,l,-.235,O(.64),.29400000000000004,.002),te(.06,.58,.043,`мкВ`,.16,.8),te(.235,.58,.043,`В`,.62,.85),ee(.375,.6,!0),h(.0085,.0085,.008,o,.375,O(.548),.272,14),this.pilot=new H(new _r(.0065,12,8),new Sn({color:`#1a0503`})),this.pilot.position.set(.375,O(.548),.277),n.add(this.pilot),h(.066,.066,.005,l,-.28,O(.375),.27,40);{let e=[[0,1],[.014,6],[.028,12],[.042,18],[.055,24]],t=w(`#030303`,1);for(let[n,r]of e)for(let e=0;e<r;e++){let i=e/r*6.2832;h(.0036,.0036,.001,t,-.28+Math.cos(i)*n,O(.375)+Math.sin(i)*n,.2732,8)}for(let e=0;e<4;e++){let t=.785+e*1.5708;h(.0045,.005,.004,s,-.28+Math.cos(t)*.061,O(.375)+Math.sin(t)*.061,.274,10)}}for(let e=0;e<5;e++)ee(-.05+e*.085,.41,e!==3&&e!==1);A(.01,.342,.022,1.1),A(.15,.342,.022,-.4),m(.066,.05,.01,l,.32,O(.34),.273,.003),h(.014,.014,.012,f,.32,O(.34),.28200000000000003,20);for(let e=0;e<9;e++){let t=m(.27,.009,.014,a,-.235,O(.078+e*.0145),.272,.002);t.rotation.x=.55}for(let e=0;e<4;e++)h(.0125,.014,.018,l,.06+e*.058,O(.182),.278,18),F(.014,.0025,.002,a,.06+e*.058,O(.182),.28800000000000003,p);M(-.04,.062,.015),M(.13,.062,.019),M(.24,.062,.012),M(.34,.062,.012);let ne=(e,t,n)=>v([[e,O(.062),.29800000000000004],[e,O(.058),.343],[e+.01,O(0),.373],[e+.02,.3,.363],...n],t,d,60);ne(-.04,.008,[[-.02,.08,.42],[-.14,.012,.54],[-.42,.012,.6],[-.72,.012,.42],[-.8,.012,.05],[-.74,.012,-.4],[-1,.012,-1.3],[-1.6,.012,-2.1]]),ne(.13,.012,[[.17,.07,.44],[.34,.016,.58],[.72,.016,.52],[.92,.016,.1],[.86,.016,-.6],[1.3,.016,-1.4],[2.2,.016,-1.9]]);let N=-.98,re=-.52;for(let e=0;e<3;e++){let t=.5+e*2.094,n=N+Math.cos(t)*.72,r=re+Math.sin(t)*.72;y([N+Math.cos(t)*.05,1.42,re+Math.sin(t)*.05],[n,.03,r],.019,i,p,10),y([N+Math.cos(t)*.05,.62,re+Math.sin(t)*.05],[N+Math.cos(t)*.42,.62,re+Math.sin(t)*.42],.009,s,p,8),P(.06,.07,.016,a,n,.012,r,p,16),P(.026,.026,.06,s,n,.045,r,p,12)}P(.036,.036,1.35,i,N,.92,re,p,20),P(.029,.029,.95,s,N,2,re,p,18),P(.023,.023,.55,o,N,2.62,re,p,16);for(let[e,t]of[[.62,.052],[1.42,.066],[1.6,.048],[2.44,.04]])P(t,t,.05,a,N,e,re,p,20),y([N+t,e,re],[N+t+.05,e+.012,re],.006,s,p);P(.062,.07,.11,i,N,2.83,re,p,24),P(.074,.074,.016,a,N,2.892,re,p,24),m(.09,.08,.13,i,-.895,2.83,re,.01);{let e=P(.034,.034,.09,a,-.895,2.83,-.42000000000000004,p,16);e.rotation.x=1.5708}for(let[e,t]of[.24,.34].entries())ne(t,.0065,[[.4+e*.06,.1,.3],[.3,.01,-.35-e*.06],[-.2,.01,-.86-e*.05],[-.7,.01,-.8-e*.06],[-.88,.14,-.62],[-.9349999999999999,.5+e*.03,-.555],[-.94,1.3,-.56-e*.012],[-.945,2.2,-.56-e*.012],[-.9099999999999999,2.62,-.62],[-.96+e*.04,2.94,-.61]]);for(let e of[.85,1.2,1.85,2.3])P(.04,.04,.012,d,-.968,e,-.534,p,14);C(p);let ie=this.head=new z;ie.position.set(N,2.98,re);let ae=(e,t,n,r=o)=>y(e,t,n,r,ie,10);m(.13,.13,.16,i,0,0,0,.014,ie);{let e=P(.03,.03,.2,a,0,0,0,ie,18);e.rotation.z=1.5708}ae([0,0,-.42],[0,0,.1],.018,i);{let e=P(.062,.062,.09,a,0,0,-.4,ie,22);e.rotation.x=1.5708}ae([-.46,0,.1],[.46,0,.1],.019,i);for(let e of[-1,1])ae([e*.44,-.46,.1],[e*.44,.46,.1],.015,i),ae([e*.44,.28,.1],[e*.06,.03,.02],.006,s),ae([e*.44,-.28,.1],[e*.06,-.03,.02],.006,s),m(.055,.055,.05,a,e*.44,0,.1,.008,ie);for(let e of[-.44,.44])for(let t of[-.44,.44]){m(.045,.045,.05,a,e,t,.1,.006,ie),ae([e,t,-.32],[e,t,1.22],.0095,o),m(.034,.034,.07,l,e,t,-.1,.006,ie);for(let n=0;n<9;n++){let r=n===0?.2:n===1?.182:.168-n*.0045,i=n===0?-.29:n===1?-.13:0+(n-2)*.185+.03;for(let[a,s]of[[1,0],[0,1]])if(ae([e-a*r,t-s*r,i+a*.02],[e+a*r,t+s*r,i+a*.02],.0036,o),n===1){ae([e-a*r,t-s*r,i+.034+a*.02],[e+a*r,t+s*r,i+.034+a*.02],.0036,o);for(let n of[-1,1])ae([e+n*a*r,t+n*s*r,i+a*.02],[e+n*a*r,t+n*s*r,i+.034+a*.02],.0036,o)}}y([e,t,-.1],[e*.3,t*.25,-.02],.004,d,ie)}C(ie),n.add(ie),this.rest=ie.quaternion.setFromEuler(new ut(-.35,.5,0,`YXZ`)).clone(),this.want=new en,n.updateMatrixWorld(!0),this.glow=new we(`#ffb068`,0,5,1.8),this.glow.position.copy(n.localToWorld(p6(-.12,1.36,.56))),t.group.add(E6(this.glow));let oe=new vt({map:this.ct,blending:2,transparent:!0,depthWrite:!1,fog:!1});oe.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`float r=length(vMapUv-.5)*2.,q=max(0.,1.-r); diffuseColor.rgb*=q*q*(vec3(1.,.93,.82)*1.6*exp(-r*30.)+vec3(1.,.74,.46)*.075*exp(-r*5.));`)},this.flare=new mt(oe),this.flare.scale.setScalar(9),this.flare.position.copy(C6),this.flare.visible=!1,t.group.add(E6(this.flare)),E6(n),this.leaves(11,1)}leaves(e,t){let n=this.cc,r=String(e).padStart(2,`0`),i=String(this.was??e).padStart(2,`0`);n.fillStyle=`#0b0c0b`,n.fillRect(0,0,384,200);for(let e=0;e<2;e++){let a=14+e*182,o=(t,r,i)=>{n.save(),n.translate(0,100),n.scale(1,i),n.beginPath(),n.rect(a,r?-88:0,174,88),n.clip(),n.fillStyle=r?`#1d1f1c`:`#191b18`,n.fillRect(a,-88,174,176),n.fillStyle=`#c8c0a2`,n.font=`500 158px Oswald`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(t[e],a+87,8),n.restore()};o(r,!0,1),o(t<1?i:r,!1,1),t<1&&(t<.5?o(i,!0,Math.max(.01,1-t*2)):o(r,!1,t*2-1)),n.fillStyle=`#000`,n.fillRect(a,98,174,4)}this.ct.needsUpdate=!0}from(e,t){let n=this.g.cam,r=p6(e,1.2,t).sub(n.position),i=r.length();return r.applyQuaternion(n.quaternion.clone().invert()),{k:1/(1+(i/7)**1.5),pan:d6(r.x/(i+1),-.8,.8)}}update(e,t,n){let{g:r}=this,i=r.world.u,a=r.audio,o=t>=0,s=n=>o&&t-e<n&&t>=n,c=r.phase===`walk`||r.phase===`board`;this.dark=o?1-n:0,i.uDark.value=this.dark;let l=this.dark*.8,u=ia;(o||this.live)&&(i.uFog.value.setRGB(m6(u.r,.0026,l),m6(u.g,.0036,l),m6(u.b,.0056,l)),r.fog?.color.copy(i.uFog.value));let d=o?t<26?1-f6(10.4,15.2,t):f6(40.8,46,t):1;a.yard={gpu:c?d:0,rate:.28+.72*d,hush:o?f6(12,16,t)*(1-f6(40,46,t)):0},r.field.spin=o?t<26?1-f6(12,15.5,t):f6(43.5,49,t):1;let f=this.head;if(!o){i.uSat.value.w=0,this.live&&(this.live=!1,this.glow.intensity=0,this.pilot.material.color.setRGB(.02,.005,.003),this.flare.visible=!1,f.quaternion.copy(this.rest),this.n=-1,this.was=void 0,this.leaves(11,1));return}this.live=!0;let p=T6(t),m=w6(t,this.d),h=f6(16.2,18.6,t)*(1-f6(...g6,t));i.uSat.value.set(m.x,m.y,m.z,h*(1+2.2*Math.exp(-(((t-27)/.55)**2)))*(1-(r.secret.glass?.eye||0))),i.uRed.value=f6(g6[0]-.4,g6[1],t);{let n=t>14.2&&t<g6[1]?w6(Math.max(t,h6),p6()):null;n?(this.o.getWorldQuaternion(this.want).invert(),n.applyQuaternion(this.want),this.want.setFromUnitVectors(p6(0,0,1),n)):this.want.copy(this.rest),f.quaternion.rotateTowards(this.want,e*.85)}(s(14.2)||s(g6[1]))&&a.play(`slew`,{g:.3*this.from(...S6).k,out:!0,pan:this.from(...S6).pan});let g=f6(3,4.5,t)*(1-.75*f6(46,51,t));this.glow.intensity=g*.075*(1-.8*n),this.pilot.material.color.setRGB(.02+.55*g,.02+.05*g,.01+.02*g);let _=t<27?d6(Math.ceil((27-t)/y6),0,11):0,v=this.from(...S6);if(_!==this.n&&(this.n>=0&&(this.was=this.n,this.flip=0,a.play(`relay`,{g:(_<4?.75:.5)*v.k,rate:.72,out:!0,pan:v.pan})),this.n=_),this.flip<1&&(this.flip=Math.min(1,this.flip+e/.22),this.leaves(_,this.flip)),p>.02&&t>this.beat){let e=p**1.6;this.beat=t+m6(.8,.085,e),a.play(`sonde`,{g:(.1+.34*p)*v.k,rate:m6(.72,1.42,e),vary:.006,out:!0,pan:v.pan})}s(0)&&(this.beat=0),s(g6[1])&&a.play(`relay`,{g:.4*v.k,rate:1.3,out:!0,pan:v.pan}),t>17.5&&t<39&&t>this.gust&&(this.gust=t+1.3+Math.random()*2,Math.random()<.6?a.play(`paper`,{g:.22+Math.random()*.2,rate:.22+Math.random()*.08,out:!0,pan:Math.random()*1.4-.7}):a.play(`creak`,{g:.16,rate:1.7+Math.random()*.6,out:!0,pan:Math.random()-.5})),s(0)&&(this.gust=0);let y=t-_6,b=this.from(C6.x,C6.z),x=Math.max(.35,b.k),S=0;y>0&&t<25.6?S=y<.9?Math.sin(y*47)*Math.sin(y*19+1)>.1?.3:.03:m6(.35,1,f6(.9,1.7,y))*(.93+.07*Math.sin(y*90)):t>=25.6&&t<27.6&&(S=.05*Math.exp(-(t-v6)*3));for(let e of[0,.16,.27,.49,.62,.9])s(23.3+e)&&a.play(`relay`,{g:.75*x,rate:1.05+e*.3,out:!0,pan:b.pan});s(25.6)&&(a.play(`clunk`,{g:.95,rate:.46,out:!0,pan:b.pan}),a.play(`hook`,{g:.55,rate:.6,out:!0,pan:b.pan,delay:.05}));let C=r.secret.lamps().spots[0];S>0&&(C[0].intensity=Math.max(C[0].intensity,C[1]*.8*S)),this.stuck=S,this.flare.visible=S>.004,this.flare.material.color.setScalar(.9*S);for(let[e,t]of r.secret.ON.entries())if(s(t)){let t=[-.4,.4,.1,.6][e];a.play(`hook`,{g:.6,rate:.52,out:!0,pan:t}),a.play(`clunk`,{g:.7,rate:.4,out:!0,pan:t,delay:.03}),a.play(`relay`,{g:.35,rate:.8,out:!0,pan:t,delay:.16})}s(40.8)&&a.play(`generator`,{g:.3,rate:.85,out:!0,pan:.3})}},tb=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),nb=(e,t,n)=>(n=tb((n-e)/(t-e)))*n*(3-2*n),rb=(...e)=>new I(...e),ib=e=>Math.atan2(Math.sin(e),Math.cos(e)),ab=(e,t,n)=>e+(t-e)*n,ob=4.6,sb=14.6,cb=18.9,lb=29,ub=g6[1]-.2,db=45.5,fb=11,pb=7,mb=400,hb=.25,gb=[1,-1].map(e=>({p:rb(e*.087,-.085,.01),q:new en().setFromEuler(new ut(Math.PI-hb,0,0))})),_b={p:rb(0,-.0685,-.138),q:new en().setFromRotationMatrix(new ii().makeBasis(rb(0,-1,0),rb(0,0,-1),rb(1,0,0)))},vb=class{constructor(e,t,n){this.g=e,this.p=n,this.home=[n.position.x,n.position.z,n.rotation.y],this.act0=n.act,this.mover0=n.mover,this.v=this.ph=this.up=this.off=this.T0=this.z=0,this.st=`post`,this.q=new en,this.d=rb(),this.B=this.build(),this.sat=this.craft(),this.G=t,n.add(this.B,this.strap),t.add(this.sat),this.me=this.hands(),t.add(this.me),this.B.visible=this.strap.visible=this.sat.visible=!1,this.mask()}get busy(){return this.st===`glass`}build(){let e=new z,t=w(`#4a5046`,.5,.25),n=w(`#1d1f1d`,.8),r=w(`#8d9290`,.35,.85),i=w(`#3a1f3c`,.06,.9);for(let a of[-1,1]){let o=(t,n,r,i,o,s=a*.035,c=0)=>{let l=A(t,n,r,i,s,c,o,e,40);return l.rotation.x=-Math.PI/2,l};o(.0235,.02,.056,t,-.052,a*.041),o(.0245,.0245,.01,n,-.08,a*.041),o(.0195,.0195,.002,i,-.0855,a*.041),o(.0235,.0225,.034,t,-.008,a*.038),O(.043,.04,.022,t,a*.037,0,.01,e),o(.015,.0165,.024,t,.032,a*.032),o(.0175,.016,.014,n,.05,a*.032),o(.0105,.0105,.001,i,.0575,a*.032);for(let e=0;e<5;e++)o(.0172,.0172,.0016,r,.025+e*.0034,a*.032);O(.02,.01,.05,t,a*.013,.002,-.01,e)}{let i=A(.0075,.0075,.062,t,0,.004,-.008,e,32);i.rotation.x=Math.PI/2;let a=A(.011,.011,.012,n,0,.004,.024,e,32);a.rotation.x=Math.PI/2;let o=A(.005,.005,.066,r,0,.004,-.008,e,24);o.rotation.x=Math.PI/2}C(e);{let e=[[-.055,1.315,-.205],[-.085,1.4,-.185],[-.085,1.5,-.1],[-.075,1.545,0],[0,1.55,.075],[.075,1.545,0],[.085,1.5,-.1],[.085,1.4,-.185],[.055,1.315,-.205]];this.strap=new H(new ta(new Cn(e.map(e=>rb(...e))),60,.0045,8),w(`#2a1a10`,.8)),this.strap.castShadow=!0}return e}hands(){let e=new _a(`pilot`,40);return e.bones[4].scale.setScalar(.001),e.visible=!1,e.w=0,e.grip=this.grips(),e.play((t,n)=>{ga(t,n,2,.1),e.w>.001&&e.grip.forEach((e,n)=>fa(t,n?-1:1,e.w,e.p.x,e.p.y,e.p.z,n?-.8:.8,-.7,.3,1))},.01),e}grips(){return gb.map(()=>({w:0,p:rb(),q:new en}))}put(e,t,n,r,i,a=0,o=0){let s=gb[t];e.w=i,e.p.copy(s.p).lerp(_b.p,a),e.p.x+=(t?-1:1)*o*(1-a),e.p.y-=o*.5,e.p.applyQuaternion(r).add(n),e.q.copy(s.q).slerp(_b.q,a).premultiply(r)}craft(){this.u={uK:{value:0},uF:{value:0},uT:{value:0}};let e=new H(new wt(2,2),new Et({uniforms:this.u,transparent:!0,depthWrite:!1,fog:!1,blending:5,blendSrc:201,blendDst:205,side:2,vertexShader:`varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vP; uniform float uK,uF,uT; void main(){ vec2 q=vP*24.,p=q+.10*vec2(sin(q.y*3.+uT*7.),sin(q.x*2.6+uT*9.)); /* the air between */ float r=length(q),edge=smoothstep(1.,.5,length(vP));
        float body=smoothstep(1.05,.45,length(p*vec2(1.35,.85))), wing=smoothstep(2.75,2.2,abs(p.x))*smoothstep(.62,.22,abs(p.y))*.80, a=max(body,wing)*.94*uK;
        float pale=exp(-r*r*.006)*edge*uK, f=exp(-r*r*1.6)*9.+exp(-r*.55)*.55+(exp(-abs(q.y)*5.-abs(q.x)*.28)+exp(-abs(q.x)*5.-abs(q.y)*.42))*1.6;
        gl_FragColor=vec4(vec3(.0021,.0027,.0040)*pale*(1.-a)+vec3(1.,.97,.90)*f*uF*edge,a); }`}));return e.frustumCulled=!1,e.renderOrder=5,e.userData.own=!0,e}mask(){let e=this.cv=document.createElement(`canvas`);e.id=`glass`,e.style.cssText=`position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2;display:none`,document.body.append(e)}paint(e,t){let n=this.cv,r=innerWidth,i=innerHeight;(n.width!==r||n.height!==i)&&(n.width=r,n.height=i);let a=n.getContext(`2d`),o=i*.475*e,s=Math.min(i*.27,r*.16);if(a.globalCompositeOperation=`source-over`,a.clearRect(0,0,r,i),a.fillStyle=`#000`,a.fillRect(0,0,r,i),o<2)return;if(a.globalCompositeOperation=`destination-out`,a.filter=`blur(${i*.012}px)`,a.beginPath(),a.arc(r/2-s,i/2,o,0,7),a.fill(),a.beginPath(),a.arc(r/2+s,i/2,o,0,7),a.fill(),a.filter=`none`,a.globalCompositeOperation=`source-over`,t>.01){let e=a.createLinearGradient(0,i,0,i*.35);e.addColorStop(0,`rgba(255,186,110,${.3*t})`),e.addColorStop(1,`rgba(255,186,110,0)`),a.save(),a.beginPath();for(let e of[-1,1])a.moveTo(r/2+e*s+o,i/2),a.arc(r/2+e*s,i/2,o*.985,0,7);a.clip(),a.fillStyle=e,a.fillRect(0,0,r,i),a.restore()}a.strokeStyle=`rgba(150,60,44,${.55*e})`,a.lineWidth=Math.max(1,i/900),a.beginPath();let c=i*.03;for(let e=-5;e<=5;e++){if(!e)continue;let t=e%5?i*.009:i*.018;a.moveTo(r/2+e*c,i*.8-t),a.lineTo(r/2+e*c,i*.8+t)}a.moveTo(r/2-5*c,i*.8),a.lineTo(r/2+5*c,i*.8),a.stroke()}pose(e,t,n){let r=this.p;this.v>.25?da(e,this.ph,this.v>2.6?2:1.4,{lean:this.v>2.6?.14:.05}):ga(e,t,4.4,.3);let i=nb(0,1,this.up),a=nb(0,1,this.off),o=this.sky*(1-a);e[12]+=.22*o,e[15]+=.5*o,e[6]+=.06*o;let s=r.grip??=this.grips(),c=Math.max(i,a),l=i*(1-a);this.put(s[0],0,this.hand,this.turn,c,a/Math.max(.001,c),.07*(1-nb(.6,1,c))),this.put(s[1],1,this.hand,this.turn,l,0,.07*(1-nb(.6,1,l))),s.forEach((t,n)=>t.w>.01&&fa(e,n?-1:1,t.w,t.p.x,t.p.y,t.p.z,n?-.8:.8,-.7,.3,1))}update(e,t,n){let{p:r,g:i,B:a}=this;if(this.st===`done`||t<ob)return;if(this.st===`post`&&(this.st=`with`,this.sky=0,this.hand=rb(0,1.27,-.2),this.turn=new en,r.mover=!0,r.gaze=null,r.play((e,t)=>this.pose(e,t),.4),a.visible=!0,this.x=r.position.x,this.zp=r.position.z),i.phase!==`walk`&&this.st!==`with`)return this.finish();let o=Math.sin(n.yaw),s=Math.cos(n.yaw),c=t>db,l=()=>[n.x+s*.42-o*.78,n.z-o*.42-s*.78];c?this.to=this.home:(!this.to||Math.hypot(n.x-this.to[0],n.z-this.to[1])>1.9)&&(this.to=l()),t>cb&&!this.T0&&!this.near&&(this.near=!0,this.to=l());let u=this.to[0]-r.position.x,d=this.to[1]-r.position.z,f=Math.hypot(u,d),p=f<.06?0:Math.min(f>7?4.4:f>2.5&&t>17.9?3.6:2,.35+f*2.2);this.v+=tb(p-this.v,-7*e,4*e),f<.05&&(this.v=0);let m=Math.min(f,this.v*e);f>1e-4&&(r.position.x+=u/f*m,r.position.z+=d/f*m),r.mover=this.v>.3&&f>1.2,this.ph+=m/(this.v>2.6?2:1.4)/r.scale.x;let h=Math.atan2(-(n.x-r.position.x),-(n.z-r.position.z)),g=w6(tb(t,16.1,g6[1]),this.d),_=Math.atan2(-g.x,-g.z),v=this.v>.3&&f>.15?Math.atan2(-u,-d):c?this.home[2]:t>18.4&&t<ub+3&&this.st!==`glass`||this.st===`glass`&&t-this.T0<2||t>ub||t<14?h:_;r.rotation.y+=ib(v-r.rotation.y)*Math.min(1,e*6);let y=f<.25&&this.v<.5,b=!c&&t>sb&&t<18.4&&this.v<.5;!this.T0&&t>cb&&t<lb&&y&&(this.T0=t,this.st=`glass`,n.vx=n.vz=0);let x=this.T0?t-this.T0:-1,S=t-ub,C=x>1&&S<1.35;this.up+=tb(+!!b-this.up,-e*1.8,e*1.5),this.off+=tb(((this.T0?x<1.25||S>.7&&S<1.8:t>18.599999999999998&&y)?1:0)-this.off,-e*2.6,e*2.4),this.sky+=tb((b||this.st===`glass`&&x>2.4&&S<.3?1:0)-this.sky,-e*1.8,e*1.5);let w=nb(0,1,this.up),T=nb(0,1,this.off),E=ab(ab(-1.25,.78,w),.05,T);this.hand.set(0,1.27,-.2).lerp(rb(0,1.735,-.125),w).lerp(rb(0,1.36,-.47),T),a.parent!==r&&r.add(a),a.scale.setScalar(1),a.position.copy(this.hand),a.quaternion.copy(this.turn.setFromEuler(new ut(E,Math.PI*T,0,`YXZ`))),this.strap.visible=!C&&w<.3&&T<.3&&!this.T0||S>2.4,this.mine=C,this.st===`glass`&&S>1.9&&(this.st=`with`,this.lower()),c&&f<.06&&Math.abs(ib(this.home[2]-r.rotation.y))<.05&&this.finish()}look(e,t,n,r,i){if(this.st!==`glass`)return i;let{p:a,B:o}=this,s=r-this.T0,c=r-ub,l=1-Math.exp(-n*5);if(s<1.8||c>-.3){let n=a.localToWorld(rb(0,1.45,-.3)).sub(e.position);t.yaw+=ib(Math.atan2(-n.x,-n.z)-t.yaw)*l,t.pitch+=(Math.atan2(n.y,Math.hypot(n.x,n.z))-t.pitch)*l}let u=nb(1.75,2.9,s)*(1-nb(.15,.85,c)),d=w6(Math.min(r,g6[1]),this.d),f=+s,p=.0026*Math.min(1,this.z*2+.3);if(d.x+=p*(Math.sin(f*2.3)+.5*Math.sin(f*5.9+1)),d.z+=p*(Math.sin(f*1.9+2)+.5*Math.sin(f*6.7)),d.normalize(),this.on){let e=rb(0,0,-1).applyQuaternion(this.q);this.q.premultiply(new en().setFromUnitVectors(e,d)).normalize()}else{this.on=!0;let e=new ii().lookAt(rb(),d,rb(0,1,0));this.q.setFromRotationMatrix(e)}u>0&&e.quaternion.slerp(this.q,u);let m=nb(1.72,1.86,s)*(1-nb(.28,.42,c)),h=this.z=nb(3.1,5.6,s)*(1-nb(-.35,.25,c));if(i=m>.5?fb*(pb/fb)**+h:i,this.mine){let t=s<5?nb(1,1.72,s):1-nb(.42,1.35,c);e.updateMatrixWorld(!0),a.updateMatrixWorld(!0),this.G.attach(o);let n=rb(0,-.012,-.075).applyQuaternion(e.quaternion).add(e.position);o.position.lerp(n,t),o.quaternion.slerp(e.quaternion,t)}o.visible=m<.5,this.eye=m;{let i=this.me,a=i.w=Math.max(nb(.25,1,s)*+(s<5),s>5?1-nb(1.35,1.85,c):0);if(i.visible=a>.002&&m<.5,i.visible){let s=Math.cos(t.yaw),c=Math.sin(t.yaw);i.rotation.y=t.yaw,i.position.set(e.position.x+c*.12,.015,e.position.z+s*.12),i.updateMatrixWorld(!0),o.updateWorldMatrix(!0,!1);let l=i.worldToLocal(o.getWorldPosition(rb())),u=i.getWorldQuaternion(new en).invert().multiply(o.getWorldQuaternion(new en));i.grip.forEach((e,t)=>this.put(e,t,l,u,a,0,.07*(1-nb(.6,1,a)))),i.tick(n,r)}}let g=nb(1.86,2.25,s)*(1-nb(.02,.28,c)),_=nb(1.62,1.74,s)*(1-nb(.4,.62,c));return this.show(_,g),this.fly(e,d,r),i}show(e,t=0){this.cv.style.display=e>.003?`block`:`none`,this.cv.style.opacity=e,e>.003&&this.paint(t,this.g.secret.orbit.stuck||0)}lower(){this.show(0),this.z=this.eye=0,this.me.visible=this.sat.visible=!1}fly(e,t,n){let r=this.sat,i=w6(Math.min(n,g6[1])),a=1-nb(g6[0],g6[1]-.25,n),o=n-27;r.visible=this.eye>.02&&a>.002,r.visible&&(r.position.copy(e.position).addScaledVector(i,mb),r.scale.setScalar(mb*.03),r.up.set(.94,0,-.34),r.lookAt(e.position),this.u.uT.value=n,this.u.uK.value=a,this.u.uF.value=Math.exp(-((o/(o<0?.07:.2))**2)))}finish(){let e=this.p;this.st!==`done`&&(this.st=`done`,this.lower(),this.B.visible=this.strap.visible=!1,e.position.x=this.home[0],e.position.z=this.home[1],e.rotation.y=this.home[2],e.mover=this.mover0,e.grip=null,e.play(this.act0,.6))}},yb=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),bb=(e,t,n)=>(n=yb((n-e)/(t-e)))*n*(3-2*n),xb=(...e)=>new I(...e),Sb=104,Cb=132,wb=class{constructor(e,t,n,r,i,a){Object.assign(this,{z0:t,z1:n,half:r,top:i});let o=13965,s=new di,c=[],l=[];this.P=new Float32Array(o*3),this.f=0,this.H=new Float32Array(o),this.X=new Float32Array(o),this.R=Float32Array.from({length:o},()=>Math.random());for(let e=0;e<=Cb;e++)for(let a=0;a<=Sb;a++){let o=a/Sb*2-1,s=t+(n-t)*e/Cb,u=r(s),d=Math.abs(o),f=e*105+a,p=yb((d-.82)/.18),m=i(Math.sign(o)*(u-.12),s),h=Math.sin(s*2.1+o*3)*.5+Math.sin(s*5.3-o*7)*.3;if(this.X[f]=Math.sign(o)*(d<.82?d/.82*u:u+.05+p*(.22+.1*h)),this.H[f]=p?m+(.95+.14*h-m)*p:i(this.X[f],s)+.02*(1+h),c.push(this.X[f]/5,s/5),a<Sb&&e<Cb){let e=f;n<t?l.push(e,e+105,e+1,e+1,e+105,e+105+1):l.push(e,e+1,e+105,e+1,e+105+1,e+105)}}s.setAttribute(`position`,new ni(this.P,3)),s.setAttribute(`uv`,new B(c,2)),s.setIndex(l),this.o=new H(s,a),this.o.castShadow=this.o.receiveShadow=!0,this.o.frustumCulled=!1,e.add(this.o),this.set(0,0,0)}set(e,t,n){this.f=e;let{P:r,H:i,X:a,R:o,z0:s,z1:c}=this,l=Math.sign(c-s),u=s+(c-s)*e,d=e*Cb,f=Math.floor(d),p=d-f;for(let e=0;e<=Cb;e++){let m=s+(c-s)*e/Cb,h=e>d,g=Math.abs(u-m);for(let s=0;s<105;s++){let c=e*105+s,d=c*3;if(h){let e=f*105+s,t=Math.min(Cb,f+1)*105+s,n=.1+.1*o[c],m=o[c]*6.28;r[d]=a[e]+(a[t]-a[e])*p,r[d+1]=i[e]+(i[t]-i[e])*p+.22+Math.sin(m)*n,r[d+2]=u+Math.cos(m)*n-l*.1}else{let e=Math.exp(-g/1.1)*.2*Math.min(1,g*3+.3),o=n*.05*Math.exp(-g/5)*(1+Math.sin(m*4.2+a[c]*1.7-t*9*l));r[d]=a[c],r[d+1]=i[c]+e+o,r[d+2]=m}}}let m=this.o.geometry;m.attributes.position.needsUpdate=!0,m.computeVertexNormals()}},Tb=[[-26.4,-17],[-37,-19],[-52,-24]],Eb=[[15,0],[15.5,-12],[15,-21],[21,-27],[32,-29],[47,-26]],e8=[[-7.6,-20],[-9,-32],[-15,-46],[-20,-60]],t8=[[5.2,-17],[10,-26],[16,-42],[20,-58]],n8=4.5,r8=2,i8=(e,t)=>{let n=new Cn(e.map(([e,n],r)=>xb(e+(r?t:0),0,n+(r?t:0))),!1,`centripetal`);return n.arcLengthDivisions=300,n.len=n.getLength(),n},a8=(e,t)=>{da(e,t,r8,{lean:.2,heavy:.6}),e[33]+=.75,e[48]+=.75,e[15]+=.1},o8=class{constructor(e){this.g=e,this.opened=!1,this.k=0,this.page=null,this.wire=this.guard=this.thrown=0,this.lost=null,this.dim=1,this.nextNum=0,this.stage=0}lamps(){if(this.L)return this.L;let e=this.g.field,t=this.L={spots:e.spots.map(e=>[e,e.intensity]),pts:[],glow:[],em:[],cone:[],nav:[],puff:[e.vapor,e.kick].map(e=>[e.mesh.material.uniforms.uC,e.mesh.material.uniforms.uC.value.clone()])},n=new Set;return this.g.plane.group.traverse(e=>{let n=e.material?.color;e.material?.isMeshBasicMaterial&&Math.max(n.r,n.g,n.b)>4&&t.nav.push(e)}),e.group.traverse(r=>{if(!r.userData.own){(r.isPointLight||r.isSpotLight&&!e.spots.includes(r))&&t.pts.push([r,r.intensity]);for(let e of[r.material].flat())e&&!n.has(e)&&(n.add(e),e.isMeshBasicMaterial&&Math.max(e.color.r,e.color.g,e.color.b)>1.05?t.glow.push([e,e.color.clone()]):e.isMeshStandardMaterial&&e.emissiveMap?t.em.push([e,e.emissiveIntensity]):e.uniforms?.uC&&e.blending===2&&!e.uniforms.uK&&t.cone.push([e,e.uniforms.uC.value.clone()]))}}),t}light(e,t){let n=this.lamps(),r=this.g.field,i=e=>[e,e**1.5,e**2.4];n.spots.forEach(([e,n],r)=>e.intensity=n*t[r]);let a=(t[0]+t[1]+t[2]+t[3])/4;for(let[t,r]of n.pts)t.intensity=r*e;for(let[e,t]of n.glow){let n=i(a);e.color.setRGB(t.r*n[0],t.g*n[1],t.b*n[2])}for(let[t,r]of n.em)t.emissiveIntensity=r*e;for(let[e,t]of n.cone)e.uniforms.uC.value.copy(t).multiplyScalar(a);r.lights.u.uOut.value=e>=1?1e9:60+9e3*e*e,r.lights.u.uDim.value=a<.02&&e<.02?0:1,r.mirror.u.uLamp.value=Math.min(e,.2+.8*a)*+(a>.01||e>.01),r.dust.material.uniforms.uA.value=a;for(let[e,t]of n.puff)e.value.copy(t).multiplyScalar(.05+.95*a);for(let e of n.nav)e.layers.mask=+(a>.5);this.dim=a}relief(){let{g:e}=this,t=e.renderer,n=new ei(1280,448,{type:ct,minFilter:Tr,magFilter:Tr}),r=new bi(-12,12,24,-24,.1,40),i=e.near.children.filter(t=>t!==e.plane.group&&t.visible),a=e.fx.group.visible,o=new Float32Array(2293760),s=t.getClearColor(new V),c=t.getClearAlpha();r.position.set(0,20,-3),r.up.set(0,0,-1),r.lookAt(0,0,-3),r.updateMatrixWorld(!0),i.forEach(e=>e.visible=!1),e.fx.group.visible=!1;let l=e.near.fog;e.near.fog=null,e.near.overrideMaterial=new Et({side:2,vertexShader:`varying float y; void main(){ vec4 w=modelMatrix*vec4(position,1.); y=w.y; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying float y; void main(){ gl_FragColor=vec4(y,0.,0.,1.); }`});let u=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setClearColor(0,1),t.setRenderTarget(n),t.clear(),t.render(e.near,r),t.readRenderTargetPixels(n,0,0,1280,448,o),t.setRenderTarget(null),t.setClearColor(s,c),t.shadowMap.autoUpdate=u,e.near.overrideMaterial=null,e.near.fog=l,i.forEach(e=>e.visible=!0),e.fx.group.visible=a,n.dispose();let d=.09375,f=48/448,p=Float32Array.from({length:114688},(t,n)=>{let r=-12+(n%256+.5)*d,i=21-((n/256|0)+.5)*f,a=e.plane.slide,s=0;for(let e=0;e<5;e++){let t=o[(n*5+e)*4];t>s&&t<11&&(s=t)}return s>.5&&s<11?s+.11+me.liftK(r,i<-10?i+a:i)*me.H:0}),m=Float32Array.from({length:448},(e,t)=>{let n=0;for(let e=0;e<256;e++)p[t*256+e]>0&&(n=Math.max(n,Math.abs(-12+(e+.5)*d)+d));return n});m=m.map((e,t)=>{let n=0;for(let e=-4;e<=4;e++)n=Math.max(n,m[yb(t+e,0,447)]);return n});for(let e of[1,-1])for(let t=e>0?1:446;t>=0&&t<448;t+=e)m[t]&&(m[t]=Math.max(m[t],m[t-e]-.75*f));this.half=e=>{let t=yb((21-e)/f-.5,0,446.999),n=t|0;return Math.max(.3,m[n]+(m[n+1]-m[n])*(t-n))+.2};{let e=.46,t=p.slice();for(let n=0;n<448;n++)for(let r=0;r<256;r++){let i=0;for(let t=-5;t<=5;t++){let a=n+t;if(!(a<0||a>=448))for(let n=-5;n<=5;n++){let o=r+n;if(o<0||o>=256||(n*d)**2+(t*f)**2>e*e)continue;let s=p[a*256+o];s>i&&(i=s)}}t[n*256+r]=i}p=t}for(let e=0;e<448;e++)for(let t of[1,-1]){let n=t>0?128:127,r=-1;for(let i=n;i>=0&&i<256;i+=t)p[e*256+i]>0&&(r=i);if(r>=0)for(let n=r+t;n>=0&&n<256;n+=t)p[e*256+n]=Math.max(1,p[e*256+n-t]-.25*d)}for(let e=0;e<80;e++){let e=p.slice();for(let t=1;t<447;t++)for(let n=1;n<255;n++){let r=t*256+n,i=(p[r-1]+p[r+1])/2,a=(p[r-256]+p[r+256])/2;e[r]=Math.max(p[r],Math.max(i,a)-.004)}p=e}return(e,t)=>{let n=yb((e+12)/24*256-.5,0,254.999),r=yb((21-t)/48*448-.5,0,446.999),i=n|0,a=r|0,o=n-i,s=r-a,c=a*256+i;return(p[c]*(1-o)+p[c+1]*o)*(1-s)+(p[c+256]*(1-o)+p[c+256+1]*o)*s}}prepare(){if(this.tarps)return;let{g:e}=this,t=this.G=new z;e.field.group.add(t);let n=this.relief(),r=e.plane.slide,i=g(1024,1024,(e,t,n)=>{e.fillStyle=`#4a4a35`,e.fillRect(0,0,t,n),k(e,t,n,60,.5,`28,27,18`,210),k(e,t,n,30,.3,`110,104,78`,160),_(e,t,n,6e4,.16);for(let t=0;t<4;t++)e.fillStyle=`rgba(20,19,13,.6)`,e.fillRect(t*256,0,5,n),e.fillStyle=`rgba(150,142,110,.22)`,e.fillRect(t*256+7,0,3,n);e.fillStyle=`rgba(24,22,16,.45)`;for(let n=0;n<2;n++)e.fillRect(0,n*512,t,4)},{repeat:[1,1]}),a=new ar({map:i,bumpMap:i,bumpScale:3,roughness:.96,side:2}),o=this.half,s=r;this.tarps=[new wb(t,18.9,-10.9,o,n,a),new wb(t,-22.5-s,-12.85,o,n,a)],this.crew=[[0,-1,0],[0,1,0],[0,-1,5.5],[0,1,5.5],[0,-1,11],[0,1,11],[1,-1,0],[1,1,0]].map(([n,r,i],a)=>{let o=new _a(`tech`,60+a);o.position.y=.015,t.add(o),e.field.people.push(o);let s={p:o,k:n,side:r,lag:i,ph:a*.3,x:0,z:0,hold:0};return o.act=s.act=(e,t)=>{if(s.v>3?a8(e,s.ph):s.v>.25?da(e,s.ph,r8*.75,{lean:.1,heavy:1}):ga(e,t,a*5.1,.35),s.hold>.01)for(let t of[-1,1])fa(e,t,s.hold,t*.19,1.3,-.3)},s}),this.logfix?.(t)}begin(){if(this.sat||this.passed)return;this.prepare();let{g:e}=this;this.sat={t:0},e.audio.klaxon(),this.once=new Set,this.runs=null,this.stays=e.stays??Math.random()<1/3,this.glass=new vb(e,this.G,e.field.line[6]),this.stays||(this.glass.st=`done`),this.light(1,[1,1,1,1])}first(e){return!this.once.has(e)&&this.once.add(e)}freeze(e){let t=this.g.field;e?(this.held=[t.techs[0]].map(e=>[e,e.act]),this.held.forEach(([e],t)=>e.play((e,n)=>{ga(e,n,t*3.3,.15),e[15]+=.3},1.2)),t.still=!0):this.held&&(this.held.forEach(([e,t])=>e.play(t,.8)),this.held=null,t.still=!1)}OFF=[9.5,11.2,12.8,14.2];END=37;ON=[40.6,42.2,43.6,44.8];DONE=52;skip(){if(!this.sat||this.passed||this.hop)return;this.hop=!0;let{g:e}=this;e.fade(1,.5),setTimeout(()=>{this.hop=!1,this.clear(),e.msg(``,0),e.say(`pa2`),e.fade(0,1.2)},650)}pass(e){let t=this.sat;if(!t)return this.orbit?.update(e,-1,1);let{g:n}=this,r=t.t+=e,i=this.OFF,a=this.ON,[o,s]=this.tarps,c=t=>r-e<t&&r>=t;c(2.4)&&n.say(`pa3`),i.forEach((e,t)=>c(e)&&n.audio.play(`clunk`,{g:.55,out:!0,rate:.62,pan:[-.4,.4,.1,.6][t]})),a.forEach((e,t)=>c(e)&&n.audio.play(`clunk`,{g:.55,out:!0,rate:.66,pan:[-.4,.4,.1,.6][t]})),c(15.5)&&this.freeze(!0),c(this.END)&&(n.say(`pa4`),this.freeze(!1)),this.light(r<26?1-bb(8,14.4,r):bb(41,50,r),[0,1,2,3].map(e=>{let t=[1,0,3,2][e];return r<26?1-bb(i[t],i[t]+.22,r)+.06*Math.exp(-(r-i[t])*2.2)*(r>i[t]):Math.min(1,.1*bb(a[t],a[t]+.15,r)+.9*bb(a[t]+.8,a[t]+6.5,r))})),this.orbit.update(e,r,this.dim);let l=r<26?bb(5,17.5,r):1-bb(39.5,50.5,r),u=r<26?bb(7,13,r):1-bb(40,45,r),d=r<26?bb(5,6,r)*(1-bb(16.5,17.5,r)):bb(39.5,40.5,r)*(1-bb(49.5,50.5,r));for(let[e,t]of[[o,l],[s,u]])e.o.visible=t>.002,e.o.visible&&e.f!==t&&e.set(t,r,d);n.field.covered=l>.55,d>.3&&r>(t.rn||0)&&(t.rn=r+.55+Math.random()*.3,n.audio.play(`paper`,{g:.55,rate:.3+Math.random()*.1,out:!0,pan:-.2}),n.audio.play(`step`,{g:.3,out:!0,pan:Math.random()-.5})),n.field.crowd?.settle([...this.crew.map(e=>e.p),...(this.runs??[]).map(e=>e.p),...this.stays?[this.glass.p]:[]]),this.flee(e,r),this.glass.update(e,r,n.walk);for(let t of this.crew){let n=t.k?s:o,i=t.k?u:l,a=Math.sign(n.z1-n.z0),c=bb(1,t.k?6.8:4.8,r),d=bb(51,57,r),f=n.z0+(n.z1-n.z0)*i,p=t.k?f:Math.min(n.z0+.4+t.lag*.19,f+t.lag),m=(1-c+d)*(t.k?11:13),h=t.side*(n.half(p)+.5+(t.k?m*.7:0)),g=p-a*m*(t.k?.3:1),_=t.p.position.x,v=t.p.position.z,y=h,b=g,x=!1,S=17.9+t.lag*.05+t.k*.2;if(r>S&&r<39.2){t.way??=i8([[h,g],...t.side<0?t.k?Tb:e8:t8],(t.lag/5.5-1)*.7);let e=r-S,n=r<28?Math.max(0,n8*(e-.35)):Math.max(0,n8*(38.7-r)),i=Math.min(1,n/t.way.len),a=t.way.getPointAt(i);x=n>=(r<28?t.way.len:13),y=a.x,b=a.z}t.p.visible=r>1&&r<57.5&&!x;let C=Math.hypot(y-_,b-v);t.v=t.seen?C/Math.max(.001,e):0,(!t.seen||C>3)&&(t.v=0),t.seen=!0,t.p.position.set(y,.015,b),t.ph+=(t.v?C:0)/(t.v>3?r8:r8*.75),t.p.mover=t.hold<.02,t.hold=r<26?bb(.9,1,c)*(1-bb(17.5,19,r)):bb(38.9,39.5,r)*(1-bb(50.4,51,r));let w=(t.v>.25?Math.atan2(-(y-_),-(b-v)):t.side*Math.PI/2)-t.p.rotation.y;w=Math.atan2(Math.sin(w),Math.cos(w)),t.p.rotation.y+=w*Math.min(1,e*7)}if(r>this.DONE&&!this.passed&&(this.passed=!0,n.say(`pa2`)),r>58){this.sat=null,this.light(1,[1,1,1,1]);for(let e of this.crew)e.p.visible=!1;for(let e of this.tarps)e.o.visible=!1;this.glass.finish()}}flee(e,t){let n=this.g.field;if(!this.runs){if(t<3.4||t>30)return;let e=(e,t,n,r=0)=>{let i=e.position,a={p:e,t0:n,home:[i.x,i.z,e.rotation.y],act0:e.act,mover0:e.mover,ph:e.seed*.37,s:0,v:0,st:`post`,hand:e.children.filter(t=>t!==e.body&&t.visible),way:i8([[i.x,i.z],...t],r)};return a.run=e=>a8(e,a.ph),a};this.runs=[...n.line.slice(0,this.stays?6:7).map((t,n)=>e(t,Tb,4+.28*n+n%2*.5,(n%3-1)*.9)),e(n.techs[1],Eb,4.3),e(n.techs[2],e8,4.7,-.5),e(n.techs[3],e8,4.2,.6),e(n.guards[0],[[n.guards[0].position.x+3,-46],[n.guards[0].position.x+7,-64]],3.6)].filter(e=>e.p.visible)}for(let n of this.runs){let{p:r,way:i}=n;if(t<n.t0)continue;let a=t<28;if(!a&&n.st!==`home`&&t<53.5-i.len/n8-(n.t0-4)*.6){n.st!==`gone`&&(n.st=`gone`,n.s=i.len,r.visible=!1);continue}if(n.st===`done`||a&&n.st===`gone`)continue;let o=a?`run`:`home`;if(o!==n.st){n.st=o,n.v=a?0:n8,r.visible=r.mover=!0;for(let e of n.hand)e.visible=!1;r.play(n.run,.35)}n.v=Math.min(n8,n.v+5*e),a||(n.v=Math.min(n.v,1.2+n.s*.9)),n.s=yb(n.s+n.v*e*(a?1:-1),0,i.len),n.ph+=n.v*e/r8;let s=n.s/i.len,c=i.getPointAt(s),l=i.getTangentAt(s),u=a?1:-1;r.position.x=c.x,r.position.z=c.z;let d=Math.atan2(-l.x*u,-l.z*u);a||(d+=Math.atan2(Math.sin(n.home[2]-d),Math.cos(n.home[2]-d))*bb(1.2,0,n.s)),d-=r.rotation.y,r.rotation.y+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,e*9),a&&n.s>=i.len&&(n.st=`gone`,r.visible=!1),!a&&n.s<=.02&&(this.back(n,.6),n.st=`done`)}}back(e,t=.01){let n=e.p;e.st=`post`,n.visible=!0,n.position.x=e.home[0],n.position.z=e.home[1],n.rotation.y=e.home[2],n.mover=e.mover0;for(let t of e.hand)t.visible=!0;n.play(e.act0,t)}clear(){for(let e of this.runs??[])e.st!==`post`&&e.st!==`done`&&this.back(e);if(this.glass?.finish(),this.g.field.covered=!1,this.tarps){for(let e of this.crew)e.p.visible=!1;for(let e of this.tarps)e.o.visible=!1}this.freeze(!1),this.sat&&this.light(1,[1,1,1,1]),this.sat=null,this.passed=!0}build(e){this.orbit=new eb(this.g),this.ck=e;let t=e.group,n=g(1024,720,(e,t,n)=>{e.fillStyle=`#8a6b43`,e.fillRect(0,0,t,n),k(e,t,n,26,.3,`52,34,16`,220),k(e,t,n,14,.2,`190,160,112`,160);for(let r=0;r<1500;r++){e.strokeStyle=`rgba(${j()<.5?`50,32,14`:`190,160,120`},${j()*.3})`,e.lineWidth=1;let r=j()*t,i=j()*n,a=j()*6.3;e.beginPath(),e.moveTo(r,i),e.lineTo(r+Math.cos(a)*14,i+Math.sin(a)*14),e.stroke()}e.strokeStyle=`rgba(48,30,12,.7)`,e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.lineTo(t/2,n*.46),e.lineTo(t,0),e.stroke(),e.save(),e.translate(t/2,n*.8),e.rotate(-.03),e.fillStyle=`rgba(140,22,16,.88)`,e.strokeStyle=e.fillStyle,e.lineWidth=7,e.strokeRect(-330,-84,660,172),e.textAlign=`center`,e.font=`600 56px Oswald`,e.fillText(`ВСКРЫТЬ ПОСЛЕ ДОЗАПРАВКИ`,0,-14,620),e.font=`500 46px Oswald`,e.fillText(`OPEN AFTER REFUELLING`,0,58,620),e.restore(),e.fillStyle=`#1f1a14`,e.font=`600 40px "PT Mono"`,e.textAlign=`left`,e.fillText(`217`,40,n*.62),e.textAlign=`right`,e.fillText(`Экз. № 1`,t-40,n*.62)}),r=this.lit=[],i=e=>{let t=new Sn({map:e,side:2});return r.push(t),t},a=this.env=new z,o=.112,s=.079,c=.78,l=(e,t,n)=>{let r=new wt(o,s*(t-e),28,14),i=r.attributes.uv,a=r.attributes.position;for(let n=0;n<i.count;n++)i.setY(n,e+(t-e)*i.getY(n)),(t<1?i.getY(n)>t-1e-4:i.getY(n)<e+1e-4)&&a.setY(n,a.getY(n)+(Math.sin(i.getX(n)*71)+Math.sin(i.getX(n)*163+1))*6e-4);return r.translate(0,s*((e+t)/2-.5),0),new H(r,n)},u=i(n);a.add(l(0,c,u));let d=l(0,c,u);d.position.z=-.0022,a.add(d);let f=this.flap=new z;f.add(l(c,1,u)),a.add(f);let p=new Sn({color:`#5d2018`}),m=this.wax=new ar({color:`#7e120e`,roughness:.28,metalness:.05,emissive:`#3a0503`,emissiveIntensity:.1});this.dimmed=[[p,new V(`#5d2018`)]];for(let[e,t,n]of[[o,9e-4,f],[9e-4,s*.21999999999999997,f]]){let r=new H(new gn(e,t,7e-4),p);r.position.set(0,s*.39,8e-4),n.add(r)}{let e=new H(new gn(9e-4,s*c,7e-4),p);e.position.set(0,s*(c/2-.5),8e-4),a.add(e)}{let e=[],t=[];for(let n=0;n<=12;n++)for(let r=0;r<=56;r++){let i=r/56*6.28318,a=n/12,o=.0112*(1+.09*Math.sin(i*3+1)+.05*Math.sin(i*7)),s=a<.68?.0019+4e-4*Math.sin(a*30):a<.78?.0019+.0012*(a-.68)/.1:.0031*Math.sqrt(Math.max(0,1-((a-.78)/.22)**2));if(e.push(Math.cos(i)*a*o,Math.sin(i)*a*o,s),n<12&&r<56){let e=n*57+r;t.push(e,e+56+1,e+1,e+1,e+56+1,e+56+2)}}let n=new di;n.setAttribute(`position`,new B(e,3)),n.setIndex(t),n.computeVertexNormals();let r=new H(n,m);m.side=2,r.position.set(0,s*.39-.004,8e-4),f.add(r)}let h=g(1240,1700,(e,t,n)=>{e.fillStyle=`#d6cba6`,e.fillRect(0,0,t,n),k(e,t,n,24,.18,`120,92,48`,320),_(e,t,n,9e3,.12),e.fillStyle=`rgba(80,60,30,.10)`,e.fillRect(0,n*.5-2,t,5);let r=(n,r,i,a,o=`"PT Mono"`,s=`#1d1a18`,c=`left`,l=400,u=t-180)=>{e.fillStyle=s,e.font=`${l} ${a}px ${o}`,e.textAlign=c,e.fillText(n,r,i,u)},i=`#5a4a36`;r(`СОВЕРШЕННО СЕКРЕТНО`,t-90,110,46,`Oswald`,`#97201a`,`right`,600),r(`Экз. единственный`,t-90,160,34,void 0,void 0,`right`),r(`ПРИКАЗ № 0217`,t/2,270,66,void 0,void 0,`center`),r(`Прочесть и запомнить.  Read and remember.`,t/2,330,40,void 0,i,`center`);let a=440,o=(e,t,n)=>{r(e,90,a,n?76:46),a+=n?66:52,r(t,90,a,n?54:44,void 0,i),a+=n?104:88};o(`1. Цель: `+cf.ru,`   Target: `+cf.en,1),o(`2. Снять: `+cf.list[1],`   Photograph: `+cf.list[0]),o(`3. В эфире цель — ЯНТАРЬ, посадка — ПРИЧАЛ`,`   On the air the target is AMBER, the landing strip PIER`),o(`4. Имён, городов и скоростей не называть`,`   No names, no cities, no speeds`),o(`5. Над территорией США связи не будет`,`   Over the United States you will hear no one`),o(`6. Этого вылета не было`,`   This flight did not take place`),e.strokeStyle=`#1b2f63`,e.lineWidth=5,e.beginPath(),e.moveTo(780,1500),e.bezierCurveTo(830,1380,870,1600,900,1480),e.bezierCurveTo(920,1420,960,1560,1130,1450),e.stroke(),r(`Начальник управления`,90,1510,40),e.save(),e.translate(560,1520),e.rotate(-.2),e.strokeStyle=`rgba(38,48,120,.62)`,e.fillStyle=e.strokeStyle,e.lineWidth=7,e.beginPath(),e.arc(0,0,118,0,7),e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(0,0,84,0,7),e.stroke(),e.font=`600 56px Oswald`,e.textAlign=`center`,e.fillText(`0217`,0,20),e.restore()});this.sheet=new H(new wt(.142,.195,12,20),i(h));{let e=this.sheet.geometry.attributes.position;for(let t=0;t<e.count;t++)e.setZ(t,.003*Math.cos(e.getX(t)*22)-.004*Math.abs(e.getY(t))*5)}this.sheet.visible=!1,t.add(a,this.sheet);for(let e of[a,this.sheet])e.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.layers.enable(3))});this.knee={p:e.kb.position.clone().add(xb(0,.0065,0)),q:e.kb.quaternion.clone()};{let t=xb(0,-.034,.0045).applyQuaternion(e.kb.quaternion);this.knee.p.copy(e.kb.position).add(t)}a.position.copy(this.knee.p),a.quaternion.copy(this.knee.q);let v=new H(new gn(.13,.1,.03));v.visible=!1,v.userData.id=`packet`,v.position.copy(this.knee.p),v.quaternion.copy(this.knee.q),t.add(v),e.hits.push(v),this.hit=v,e.at.packet=[a,.03,-.01,.002],this.switch(e),this.knees()}knees(){let e=this.opened,t=this.ck.kbT;if(!t.own){let e=t.own=t.redo;t.redo=t=>{e(t),this.knees()}}let n=t.image.getContext(`2d`);n.fillStyle=`#d3c9a8`,n.fillRect(0,0,512,700),k(n,512,700,12,.2,`110,84,44`,160),n.fillStyle=`#2a2a33`,n.textAlign=`left`,n.font=`600 34px Oswald`,n.fillText(`ПОЛЁТНОЕ ЗАДАНИЕ № 7`,40,60),n.font=`24px "PT Mono"`,[`Взлёт       23:40`,`М 2,7   ПВРД`,`М 5,4   ГПВРД`,`Н крейс   35 км`,...e?[`Цель     ЯНТАРЬ`,` 1 БАНГОР`,` 2 ЭВЕРЕТТ`,` 3 БРЕМЕРТОН`,` 4 ПОРТ`,` 5 БОИНГ-ФИЛД`,`Уход     ПРИЧАЛ`]:[`Цель     в пакете`]].forEach((e,t)=>n.fillText(e,44,120+t*46)),n.strokeStyle=`#a3201a`,n.lineWidth=4,n.strokeRect(34,278,430,48),t.needsUpdate=!0}given(){this.opened=!0,this.page=null,this.env.visible=this.sheet.visible=!1,this.hit.userData.off=!0,this.knees()}sealed(){this.opened=!1,this.env.visible=!0,this.hit.userData.off=!1,this.knees()}mayOpen(){let e=this.g;return!this.opened&&!this.page&&e.world.mode===`high`&&!e.tank.on&&(e.tank.done||e.f.mode>0)}open(){let{g:e}=this;if(this.page)return this.next();this.mayOpen()?(this.page={s:`up`,t:0},e.warp=1,e.audio.paper(),e.focusOff?.()):(e.audio.deny(),this.opened||e.msg(`The packet stays sealed until you have refuelled`,4))}next(){let e=this.page;if(e?.s===`read`&&e.t>.8){e.s=`down`,e.t=0,this.g.audio.paper();let t=this.ck.pilot;t.hold(1),t.hold(-1)}}eye(e,t,n,r,i){let a=this.g.cam,o=this.ck.group;this.m??=new ii,this.m.copy(o.matrixWorld).invert().multiply(a.matrixWorld),r.set(e,t,n).applyMatrix4(this.m),this.qa??=new en,i.setFromRotationMatrix(this.m).multiply(this.qa.setFromAxisAngle(xb(1,0,0),-.1))}paper(e){let t=.72/Math.max(.3,this.g.exp||1);for(let e of this.lit)e.color.setRGB(t,t*.97,t*.9);for(let[e,n]of this.dimmed)e.color.copy(n).multiplyScalar(t);let n=this.page;if(!n)return;let{env:r,sheet:i,flap:a,knee:o}=this,s=this.g,c=this.ck.pilot,l=n.t+=e,u=this.v1??=xb(),d=this.q1??=new en,f=t=>l-e<t&&l>=t;if(s.warp=1,n.s===`up`){this.eye(0,-.012,-.3,u,d);let e=bb(.05,.75,l);r.position.lerpVectors(o.p,u,e),r.quaternion.slerpQuaternions(o.q,d,e),f(.02)&&(c.hold(1,[r,.053,-.018,.002]),c.hold(-1,[r,-.053,-.018,.002])),f(1.15)&&(c.hold(1,[a,.046,.026,.002]),s.audio.play(`dull`,{g:.35}));let t=bb(1.35,1.95,l);if(f(1.35)&&(s.audio.play(`paper`,{g:.75,rate:1.5}),s.audio.play(`paper`,{g:.45,rate:.8,delay:.1})),a.position.set(.09*t,.02*t,.025*t),a.rotation.set(0,-.5*t,-.7*t),f(2.05)&&(i.visible=!0,c.hold(1,[i,.066,-.03,.002]),s.audio.paper()),l>2){let e=bb(2,3,l);this.eye(0,-.012+.05*Math.sin(e*3.14),-.3+.055*e,i.position,i.quaternion),i.position.lerpVectors(r.position,i.position,.15+.85*e),i.scale.setScalar(.72+.28*e);let t=bb(2.4,3.2,l);r.position.lerp(o.p,t),r.position.y-=.25*t,f(2.6)&&c.hold(-1,[i,-.066,-.062,.002]),t>=1&&(r.visible=!1)}l>3.2&&(n.s=`read`,n.t=0,this.opened=!0,this.knees(),s.nav.dirty())}else if(n.s===`read`)this.eye(.0015*Math.sin(l*.9),-.012+.001*Math.sin(l*1.3),-.245,i.position,i.quaternion),l>40&&this.next();else{let e=bb(0,.8,l);this.eye(0,-.012,-.245,u,d),i.position.lerpVectors(u,o.p,e),i.quaternion.slerpQuaternions(d,o.q,e),i.scale.setScalar(1-.55*e),l>.8&&(i.visible=!1,this.page=null,this.hit.userData.off=!0)}}get deaf(){let e=this.g.f;return!e.ground&&!this.g.kam&&(e.mode===2&&e.M>7.6||this.over())}over(){let e=this.g.f;return e.lat>24&&e.lat<72&&e.lon>-170&&e.lon<-52&&e.alt>9e3}hush(){this.reading&&=null,this.quiet=Math.max(this.quiet??0,this.g.t+11)}end(){this.lost=null,this.blow=0,this.g.audio.hiss(0)}numbers(e){let{g:t}=this,n=t.f,r=t.audio;if(r.hiss?.(this.deaf?1:this.reading?.45:0),this.deaf||t.dead||t.tank.on||t.land.on||![`cruise`,`egress`].includes(t.phase)||!(n.mode>0||t.phase===`egress`)||this.page){this.reading=null,this.quiet=Math.max(this.quiet??0,t.t+5);return}if(t.t<(this.quiet??0))return;if(!this.reading){let e=[2,1,7,-1,2,1,7,-2];for(let t=0;t<3;t++){for(let t=0;t<5;t++)e.push(Math.random()*10|0);e.push(-2)}this.reading={d:e,i:0,next:t.t}}let i=this.reading;if(t.t<i.next)return;if(i.i>=i.d.length){this.reading=null,this.quiet=t.t+26+Math.random()*20;return}let a=i.d[i.i++];if(a<0){i.next=t.t+(a===-1?.8:1.7);return}i.next=t.t+.92,r.digit(a);let o=i.d.slice(0,i.i).lastIndexOf(-2)+1;t.digits?.(i.d.slice(o,i.i).map(e=>e<0?`  `:e).join(` `))}switch(e){let t=e.M,n=this.sw=new z;e.P.add(n),n.position.set(...this.PLACE),n.rotation.set(0,.24,0),n.scale.setScalar(.84);let r=w(`#8a1510`,.5,.15),i=w(`#2a2e30`,.6,.4);r.side=2,O(.05,.084,.008,i,0,0,.002,n),O(.04,.066,.004,t.blk,0,-.002,.0075,n);for(let[e,r]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let i=A(.0028,.0028,.002,t.st,e*.0205,r*.0375,.007,n,12);i.rotation.x=1.5708}{let e=g(256,64,e=>{e.clearRect(0,0,256,64),e.fillStyle=`#b9b29a`,e.font=`600 46px Oswald`,e.textAlign=`center`,e.fillText(`217-0`,128,48)}),t=new H(new wt(.022,.0055),new ar({map:e,transparent:!0,roughness:.8}));t.position.set(0,-.0365,.0066),n.add(t)}A(.0085,.0092,.006,t.gm,0,-.004,.011,n,6).rotation.x=1.5708;let a=this.lever=new z;a.position.set(0,-.004,.012),n.add(a);let o=A(.003,.0024,.026,t.st,0,0,.013,a,16);o.rotation.x=1.5708;let s=new H(new _r(.005,18,14),r);s.position.z=.027,a.add(s),a.rotation.x=.42;let c=this.cap=new z;c.position.set(0,.027,.013),n.add(c);{let e=.0145,n=Array.from({length:19},(e,t)=>{let n=t/18;return[-.052*n,.03*Math.sin(Math.min(1,n*1.5+.12)*Math.PI/2)**.8*(n>.82?Math.sqrt(Math.max(0,1-((n-.82)/.18)**2))*.72+.28:1)]}),i=[],a=[];n.forEach(([t,n])=>i.push(-.0145,t,0,-.0145,t,n-.002,-.0125,t,n,.0125,t,n,e,t,n-.002,e,t,0));for(let e=0;e<18;e++)for(let t=0;t<5;t++){let n=e*6+t;a.push(n,n+6,n+1,n+1,n+6,n+7)}let o=new di;o.setAttribute(`position`,new B(i,3)),o.setIndex(a),o=o.toNonIndexed(),o.computeVertexNormals();let s=new H(o,r);s.castShadow=!0,c.add(s),A(.0024,.0024,.034,t.st,0,.001,.002,c,12).rotation.z=1.5708}let l=w(`#c2b08c`,.5,.3),u=e=>new H(new ta(new Cn(e.map(e=>xb(...e))),40,.001,7),l);this.wireA=new z,this.wireB=new z,n.add(this.wireA,this.wireB),this.wireA.add(u([[-.018,-.02,.01],[-.0165,-.026,.018],[-.004,-.0275,.024],[.006,-.0272,.024],[.0165,-.025,.018],[.018,-.02,.01]]),u([[.004,-.0272,.024],[.007,-.031,.025],[.006,-.037,.024],[.0045,-.041,.022]])),this.wireB.add(u([[-.018,-.02,.01],[-.02,-.026,.016],[-.019,-.033,.017]]),u([[.018,-.02,.01],[.021,-.024,.017],[.024,-.031,.016]])),this.wireB.visible=!1;let d=A(.0062,.0062,.003,w(`#a3a6a6`,.6,.3),.0042,-.045,.0215,this.wireA,24);d.rotation.x=1.3;let f=A(.0044,.0044,.0033,w(`#5f6162`,.6,.7),.0042,-.045,.0216,this.wireA,20);f.rotation.x=1.3;for(let e of[n])e.traverse(e=>{e.isMesh&&(e.receiveShadow=!0,e.layers.enable(3),e.material.isMeshStandardMaterial&&(e.material.envMapIntensity??=.5))});let p=new H(new gn(.056,.092,.05));p.position.z=.02,p.visible=!1,p.userData.id=`sd`,n.add(p),e.hits.push(p),e.at.sd=[n,0,-.022,.04]}PLACE=[-.199,-.0035,.008];touch(){let{g:e}=this;this.thrown||(this.wire?this.guard?(this.thrown=1,e.audio.play(`clunk`,{g:.7}),this.blow=.42):(this.guard=1,e.audio.play(`dull`,{g:.5}),this.ck.at.sd=[this.sw,0,-.006,.034]):(this.wire=1,this.wireA.visible=!1,this.wireB.visible=!0,e.audio.play(`toggle`,{g:.5,rate:1.3})))}wound(e){if(this.lost)return;let{g:t}=this,n=t.f;this.lost={t:0,why:e,r:Math.random()<.5?-1:1},n.run=n.run2=0,n.ap=!1,n.thr=0,t.warp=1,t.pip=!1,t.mapOpen(!1)}fall(e){this.blow>0&&(this.blow-=e,this.blow<=0&&(this.g.f.crashed=`self`));let t=this.lost;if(!t)return;let{g:n}=this,r=n.f,i=t.t,a=t.t+=e,o=e=>i<e&&a>=e;n.warp=1,r.ap=!1,r.thr=0,r.run=r.run2=0;let s=bb(0,9,a);r.v=Math.max(420,r.v-e*85*s),r.T=Math.min(r.T,2300),r.dmg=0,r.gamCmd=r.gam=Math.max(-.85,r.gam-e*.045),r.roll+=e*t.r*(.1+.32*s)+Math.sin(a*2.3)*e*.12,r.roll=Math.atan2(Math.sin(r.roll),Math.cos(r.roll)),r.alt=Math.max(5200,r.alt-e*620*s),n.shake=Math.max(n.shake||0,.5+.5*Math.sin(a*7)**2),n.power=a<.5?0:.55+.35*(Math.sin(a*13)*Math.sin(a*5.1)>-.2?1:-.8),o(1.2)&&n.audio.creak(.8),o(9)&&n.audio.creak(.7),o(19)&&n.audio.creak(.9),o(4.2)&&n.say(`sd1`),o(13.5)&&n.say(`sd2`),o(22.5)&&n.say(`sd3`),a>33&&!this.thrown&&(r.crashed=`lost`)}update(e){if(this.lk!==this.ck.lk){this.lk=this.ck.lk;let{kb:e,group:t}=this.ck,n=new ii().copy(t.matrixWorld).invert();e.updateWorldMatrix(!0,!1),n.multiply(e.matrixWorld),this.knee.p.set(0,-.034,.0045).applyMatrix4(n),this.knee.q.setFromRotationMatrix(n),this.page||(this.env.position.copy(this.knee.p),this.env.quaternion.copy(this.knee.q)),this.hit.position.copy(this.knee.p),this.hit.quaternion.copy(this.knee.q)}this.paper(e),this.numbers(e),this.fall(e);let t=(t,n,r)=>t+(n-t)*Math.min(1,e*r);this.ga=t(this.ga??0,this.guard,11),this.la=t(this.la??0,this.thrown,22),this.cap.rotation.x=-2*this.ga,this.lever.rotation.x=.42-.84*this.la}},{sin:s8,cos:c8,PI:l8,abs:u8,min:d8,max:f8,floor:p8,exp:m8,sqrt:h8,hypot:g8}=Math,_8=(e,t,n)=>new I(e,t,n),v8=(e,t=0,n=1)=>f8(t,d8(n,e)),y8=(e,t,n)=>(n=v8((n-e)/(t-e)))*n*(3-2*n),b8=(e,t,n)=>e+(t-e)*n,x8=(e,t,n)=>e.map((e,r)=>b8(e,t[r],n)),S8=e=>{let t=s8(e*127.1+11.7)*43758.5453;return t-p8(t)},C8=-21.6,w8=17.2,T8=`#00ff00`,E8=`#ff0000`,ex={b1:`You'll go alone. In this.`,b2:`They will see you.`,b3:`Bring back the film. If you can't, they mustn't find her.`},tx=`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,nx=`float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }`,rx={keep:`varying vec2 v; uniform sampler2D a,b,c; uniform vec2 k; void main(){ vec3 s=texture2D(a,v).rgb; vec4 t=texture2D(c,v); vec2 n=min(s.gr,vec2(1.7))*(1.-t.a)+t.gr*t.a*1.1; gl_FragColor=vec4(max(n,texture2D(b,v).rg*k-.003),0.,1.); }`,blur:`varying vec2 v; uniform sampler2D a; uniform vec2 d; void main(){ vec2 s=vec2(0.); float w=0.; for(int i=-6;i<=6;i++){ float g=exp(-float(i*i)/14.); s+=g*texture2D(a,v+d*float(i)).rg; w+=g; } gl_FragColor=vec4(s/w,0.,1.); }`,glass:`varying vec2 v; uniform sampler2D a,b,c; uniform vec2 S,P; uniform float T,L,N,Q,F; ${nx}
void main(){ vec2 q=v*2.-1.; q*=1.+dot(q.yx*q.yx,vec2(.022,.030)); vec2 f=vec2(q.x,q.y/L); vec2 e=smoothstep(vec2(1.),vec2(1.)-14./S,abs(f)); q/=P; float in1=step(abs(q.x),1.)*step(abs(q.y),1.); vec2 u=q*.5+.5;
 float band=hash(vec2(floor(u.y*46.),floor(T*24.))), slow=hash(vec2(floor(u.y*7.+T*3.),floor(T*12.))); u.x+=Q*((band-.5)*.10*step(.55,slow)+sin(u.y*90.+T*60.)*.004);
 float line=.5+.5*cos(v.y*S.y*3.14159*2./3.); vec2 n=texture2D(a,u).rg*in1,h=texture2D(b,u).rg*in1,w=texture2D(c,u).rg*in1; float open=min(5.,1./sqrt(P.x*P.y));
 float hum=(.985+.015*sin(T*50.)+.05*exp(-pow((fract(T*.11)-u.y)*7.,2.)))*open; vec2 x=(n*mix(.62,1.14,line)+h*.80+w*.55)*hum;
 float g=hash(gl_FragCoord.xy+floor(T*30.)*17.); x.r+=N*pow(g,3.)*(.25+.75*band)*in1+F*(.5+.5*line)*(1.-.4*dot(f,f)); x*=.94+.12*g;
 vec3 c=vec3(.07,1.,.40)*x.r+vec3(1.,.10,.045)*x.g*1.25; c+=vec3(.75,.25,.50)*pow(max(0.,x.r-.62),1.4)*.9+vec3(.2,.62,.40)*pow(max(0.,x.g-.85),1.4)*.7;
 if(P.y<.2) c+=vec3(.6,1.,.75)*exp(-pow(abs(f.y)*160.,1.3))*smoothstep(P.x+.02,P.x,abs(f.x))*2.; /* the raster shut to a line, and the line to a spot */
 c+=vec3(.003,.013,.007)*(1.2-dot(f,f)*.5)*(.7+.3*line); c*=e.x*e.y*(1.-.36*dot(f,f)*.5); gl_FragColor=vec4(c,1.); }`},ix=`uniform vec4 uCfg; uniform float uHull,uSlide; varying vec3 vW; varying float vG; float lr(float a,float b,float x){ return clamp((x-a)/(b-a),0.,1.); }
vec3 bend(vec3 p){ vG=0.; if(uHull>.5){ if(p.z<-15.35){ float a=uCfg.y*.262,c=cos(a),s=sin(a),Y=p.y+.36,Z=p.z+14.95; p.y=-.36+Y*c+Z*s; p.z=-14.95-Y*s+Z*c; } float k=abs(p.x)-6.2; if(k>0.&&uCfg.z>.001){ float s=sign(p.x),a=uCfg.z*smoothstep(0.,.22,k),c=cos(a),q=sin(a),y=p.y+.45; p.x=s*(6.2+k*c+y*q); p.y=-.45+y*c-k*q; } if(p.z<-10.95){ p.z-=uSlide; vG=1.; } } return p; }`,ax={v:`${ix} void main(){ vec4 w=modelMatrix*vec4(bend(position),1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,f:`varying vec3 vW; varying float vG; uniform vec3 uL; uniform float uSlide; uniform float uSlit,uSlW,uSl,uKey,uRim,uHeat,uT,uDis,uRed,uFlash,uSeam; ${nx}
void main(){ if(uSlide>.02&&vG>.001&&vG<.999) discard; vec3 n=normalize(cross(dFdx(vW),dFdy(vW))),e=normalize(cameraPosition-vW); if(dot(n,e)<0.) n=-n; float cell=hash(floor(vW.xz*4.)+floor(vW.y*4.)*7.); if(cell<uDis) discard;
 float d=max(dot(n,uL),0.),s=exp(-pow((vW.z-uSlit)/uSlW,2.)),r=pow(1.-max(dot(n,e),0.),3.); float gl=pow(max(dot(n,normalize(uL+e)),0.),26.); float I=uKey*(pow(d,2.2)+gl*1.8)+uRim*r+s*uSl*(.10+.90*d+.5*r)+uFlash*max(-n.y*.8+n.z*.4,0.);
 float h=uHeat*exp(-(vW.z+21.6)*mix(.40,.15,uHeat))*(.82+.18*sin(vW.z*3.-uT*34.+hash(floor(vW.xz*3.))*3.)); I+=h*(1.1+r); I+=step(cell,uDis+.06)*step(.001,uDis)*1.2; vec2 pc=vec2(vW.x*.85,vW.z*.62+step(0.,vW.x)*.37); pc.x+=.5*mod(floor(pc.y),2.); vec2 pf=abs(fract(pc)-.5),pw=fwidth(pc); float far1=1.-smoothstep(.10,.40,max(pw.x,pw.y)); float seam=far1*max(smoothstep(.5-pw.x*1.6,.5,pf.x),smoothstep(.5-pw.y*1.6,.5,pf.y))*uSeam; I*=(1.-.30*uSeam*far1*hash(floor(pc)+3.))*(1.-.65*seam);
 I=1.25*(1.-exp(-I*.85)); I*=.80+.4*hash(gl_FragCoord.xy+fract(uT)*91.); gl_FragColor=vec4(uRed>.5?vec3(I*1.3,0.,0.):vec3(0.,I,0.),1.); }`,l:`varying vec3 vW; varying float vG; uniform float uSlide,uSlit,uSlW,uSl,uLine,uHeat,uA,uRed,uDis; void main(){ if(uSlide>.02&&vG>.001&&vG<.999) discard; float s=exp(-pow((vW.z-uSlit)/uSlW,2.))*uSl; float I=uA*(uLine+s*.55+uHeat*exp(-(vW.z+21.6)*.10)*.8)*(1.-uDis); gl_FragColor=vec4(uRed>.5?vec3(I,0.,0.):vec3(0.,I,0.),1.); }`},ox={v:`attribute vec3 aV; uniform float uGo,uPx; varying float vI; ${ix} void main(){ vec3 p=bend(position); float r=fract(aV.x*17.3+aV.y*7.1),t=max(0.,uGo-r*1.1-(p.z+21.6)*.035); p+=aV*t*(1.5+3.*t)+vec3(0.,-.25*t*t,t*t*(3.+7.*r)); vW=p; vI=step(.0001,t)*exp(-t*(.55+r))*1.3; vec4 q=viewMatrix*modelMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=uPx*(1.+t*.4); }`,f:`varying float vI; varying vec3 vW; void main(){ if(vI<.01) discard; gl_FragColor=vec4(0.,vI,0.,1.); }`},sx={v:`attribute vec3 aS; varying vec3 vS; ${ix} void main(){ vS=aS; vec4 w=modelMatrix*vec4(bend(position),1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,f:`varying vec3 vS; varying vec3 vW; uniform float uT,uA; void main(){ float f=fract(vS.x*.035-uT*(1.5+vS.z*1.4)+vS.y); float I=uA*pow(f,5.)*exp(-vS.x*.030)*1.5; gl_FragColor=vec4(0.,I,0.,1.); }`},cx={v:`varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,f:`varying vec3 vP; uniform float uA,uT; void main(){ float z=vP.z; float d=.55+.45*pow(abs(cos(z*.62)),6.); float I=uA*d*exp(-z*.13)*(.85+.15*sin(uT*90.+z*5.)); gl_FragColor=vec4(0.,I,0.,1.); }`},lx=`uniform float uGo,uY,uK,uDZ,uAmp,uSolid; varying float vH,vD; ${nx} float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float land(vec2 p){ float h=0.,a=.5; vec2 q=p*.0042+40.; for(int i=0;i<5;i++){ float n=1.-abs(vn(q)*2.-1.); h+=a*n*n*1.25; q=q*2.07+13.; a*=.48; } float sea=smoothstep(.30,.52,vn(p*.0011+7.)); return h*mix(.25,1.,sea)*smoothstep(15.,260.,abs(p.x+60.*sin(p.y*.004))); }
void main(){ vec3 p=position; p.z+=mod(uGo,uDZ); float h=land(vec2(p.x,p.z-uGo+3000.)); vH=h; float d=length(p.xz); vD=d; p.y=h*uAmp-uY-d*d*uK; vec4 q=viewMatrix*vec4(p,1.); if(uSolid<.5) q.xyz*=.992; gl_Position=projectionMatrix*q; }`,ux=`varying float vH,vD; uniform float uA,uFar,uSolid,uFire; void main(){ if(uSolid>.5){ gl_FragColor=vec4(0.,0.,0.,1.); return; } float I=uA*(.34+3.4*vH*vH)*exp(-vD/uFar); gl_FragColor=vec4(uFire*(.15+1.6*vH*vH)*exp(-vD/700.),I,0.,1.); }`,dx={v:`varying vec3 vP,vN,vE; void main(){ vP=position; vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*position); vE=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`,f:`varying vec3 vP,vN,vE; uniform float uOn,uHot,uT,uSeed; float ln(float x){ float w=max(fwidth(x),1e-4); return 1.-smoothstep(0.,1.4*w,abs(fract(x-.5)-.5)); }
void main(){ vec3 p=normalize(vP); float lat=asin(clamp(p.y,0.,1.))/1.5708, a=atan(p.z,p.x)/6.28318; float r=pow(1.-abs(dot(normalize(vN),vE)),2.6), sw=pow(fract(a-uT*(.28+uHot*.5)+uSeed),14.); float grow=smoothstep(lat-.04,lat,uOn*1.1); float I=(r*.42+ln(lat*7.)*.20+ln(a*24.)*.13*(1.-lat)+sw*.42)*grow+exp(-pow((lat-uOn*1.1)*22.,2.))*step(uOn,.99)*.9;
 I*=.62*step(.001,uOn); gl_FragColor=vec4(I*uHot*1.5,I*(1.-uHot),0.,1.); }`},fx={v:`attribute vec2 aI; varying vec2 vI; uniform float uPx; void main(){ vI=aI; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=uPx; }`,f:`varying vec2 vI; uniform float uA,uRev; void main(){ if(vI.y>uRev) discard; float I=uA*vI.x*(1.+2.*exp(-(uRev-vI.y)*26.)); gl_FragColor=vec4(COL,1.); }`},px={v:`varying vec3 vP,vN,vE; void main(){ vP=position; vec4 w=modelMatrix*vec4(position,1.); vN=normalize(position); vE=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`,f:`varying vec3 vP,vN,vE; uniform float uA; ${nx} void main(){ float c=max(dot(normalize(vN),vE),0.); vec2 q=vP.xz*.17; float town=step(.90,hash(floor(q)))*smoothstep(.45,.9,hash(floor(q*.07)+9.)); float I=pow(1.-c,14.)*1.1+pow(1.-c,4.)*.10+town*(1.-pow(1.-c,3.))*.8; gl_FragColor=vec4(0.,I*uA,0.,1.); }`},mx={v:`varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,f:`varying vec2 v; uniform float uA; void main(){ float I=exp(-dot(v*vec2(2.,3.4),v*vec2(2.,3.4)))*.85+exp(-pow(v.y*26.,2.))*exp(-v.x*v.x*3.)*.5; gl_FragColor=vec4(0.,I*uA,0.,1.); }`},hx=[[1.35,2],[2.05,1],[2.75,7],[3.85,2],[4.55,1],[5.25,7]],gx=[[-330,-620,250,.25],[300,-900,290,.75],[-120,-1380,270,1.2],[470,-1560,300,1.55],[-600,-1650,300,1.8],[150,-2050,320,2.05],[-330,-2350,300,2.25]],_x=4.5,vx=5.14,yx=[{d:6.3,at:[[.35,e=>e.play(`relay`,{g:.5,rate:.7})],...hx.map(([e,t])=>[e,e=>e.digit(t)])],hiss:1,f(e,t){e.pow(y8(.35,.5,t)*.004+y8(.7,1.15,t),1),e.draw=`trace`,e.N=.05+.5*m8(-u8(t-.9)*5)}},{d:3.6,at:[[0,e=>{e.play(`clunk`,{g:.7,rate:.7}),e.play(`gyro`,{g:.1})}]],mood:`climb`,f(e,t,n){e.ship(0,1),e.lamp(b8(-25,-7,n),1.7,1.1,[.5,.75,.4]),e.U.uRim.value=.1,e.look([-3.2,-.2,-27],[-3.9,.6,-23],[0,-1,-19],[0,0,-14],n,34)}},{d:3,at:[[0,e=>e.play(`creak`,{g:.35,rate:.7})]],mood:`climb`,f(e,t,n){e.ship(0,1),e.lamp(b8(-8,20,n),2.6,1.1,[-.6,.6,.5]),e.U.uRim.value=.1,e.look([7.6,3.6,21.5],[6.6,3,20],[-.5,.9,4],[-.5,1.2,4],n,36)}},{d:3,at:[[0,e=>e.play(`hydraulic`,{g:.22,rate:.7})]],mood:`climb`,f(e,t,n){e.ship(0,1),e.lamp(b8(17,-12,n),2.2,1,[.35,-.8,.3]),e.U.uRim.value=.1,e.look([4.4,-3.7,-9],[3.4,-3.5,-5],[-.6,-.9,3],[-.6,-.8,6],n,46)}},{d:5.4,say:[`b1`,.9],at:[[4.75,e=>{e.play(`clunk`,{g:.9,rate:.6}),e.play(`boom`,{g:.25,rate:.6})}]],mood:`climb`,f(e,t,n){let r=y8(0,2.4,t)*+(t<4.75);e.ship(0,1),e.lamp(99,1,0,[0,.55,.84]),e.haze(r*.62),e.U.uRim.value=.16*r,e.U.uLine.value=.035*r,e.look([0,-3,-44],[0,-2.6,-37],[0,.1,0],[0,0,0],n,21)}},{d:11,five:!0,at:[[0,e=>{e.play(`relay`,{g:.5,rate:.8}),e.play(`chill`,{g:.3})}],[2.2,e=>{e.play(`hook`,{g:.7}),e.jolt(.4)}],[3.2,e=>e.play(`ignite`,{g:.3,rate:1.3})],[4.4,e=>e.play(`slew`,{g:.4})],[4.8,e=>e.hydraulics(!0)],[6.6,e=>e.play(`slatRun`,{g:.35})],...[0,1,2,3,4].map(e=>[6.85+e*.2,t=>t.lock(e)]),...[8.95,9.4,9.85,10.3].map(e=>[e,e=>e.play(`whoosh`,{g:.35,rate:1.7})])],mood:`climb`,f(e,t){e.kits(t)}},{d:6.2,at:[[.1,e=>e.rails(5)],...[0,1,2,3,4].map(e=>[4.55+e*.13,t=>t.lock(e)]),[4.5,e=>e.play(`jolt`,{g:.8})],[5.3,e=>e.play(`heart`,{g:.8})]],mood:`climb`,f(e,t,n){let r=1-y8(.2,4.6,t);e.ship(0,1,f8(5e-4,r)),e.lamp(-11.4-4.6*r*.5,.5+2.6*r,.8*(t<4.75?1:f8(0,1-(t-4.75)*3)),[.7,.5,-.4]),e.U.uRim.value=.22*(1-y8(4.6,5.6,t)),e.U.uLine.value=.05*(1-y8(4.6,5.6,t)),e.F=.35*m8(-f8(0,t-4.55)*9)*(t>4.55),e.jolt=t>4.5?m8(-(t-4.5)*5):0,e.look([5.6,1.9,-18.6],[3.6,1,-14.2],[0,0,-13.2],[0,0,-11.4],y8(0,1,n),40)}},{d:4,at:[[0,e=>{e.ignite(),e.play(`whoosh`,{g:.6})}]],mood:`cruise`,snd:{jet:.9,wind:.3},f(e,t,n){e.ship(1,0),e.sky(.35),e.ground(200*t,480+520*n,2e-5,1.4,2e3,0,42),e.light(.16,1,[.2,.7,.6]),e.U.uLine.value=.12,e.flame(1),e.jolt=.3,e.tilt(s8(t*1.3)*.2,.62),e.km=b8(9,24,n),e.draw=`ladder`,e.look([-15,-13,40],[13,3,47],[0,2,-6],[0,-2,-16],y8(0,1,n),54)}},{d:5.4,at:[[0,e=>{e.boom()}],[.4,e=>e.play(`hydraulic`,{g:.16,rate:.7})],[4.55,e=>e.play(`clunk`,{g:.55,rate:.7})]],mood:`high`,snd:{jet:.5,scram:.4},f(e,t,n){e.reshape(v8((t-.3)/4.3)),e.sky(y8(0,.6,n));{let r=y8(.22,.42,n);r<1&&e.ground(1700+420*t,760+900*n,4e-5+1e-4*n,1.1*(1-r),2600,0,80),r>0&&(e.globe(r),e.all.land.visible=!1,r<1&&(e.N=.5*(1-u8(r*2-1))))}e.light(.15,1.2,[.2,.6,.75]),e.U.uLine.value=.1,e.flame(1.1),e.tilt(0,.42*(1-y8(.45,1,n))),e.jolt=.3*(1-n),e.N+=.03,e.km=b8(24,68,y8(0,.95,n)),e.draw=`ladder`,e.look([16,-5,58],[-22,13,66],[0,1,-10],[0,-2,-30],y8(0,1,n),40)}},{d:7.4,say:[`b2`,4.7],at:[[0,e=>e.play(`relay`,{g:.5})],...[0,1,2,3].map(e=>[.95+e*1.75,t=>e?t.play(`ping`,{g:.1+e*.06,rate:.5+(e>2)*.25}):0]),[6.2,e=>e.play(`rwr`,{g:.3,rate:.8})]],mood:`hunted`,tension:.3,hiss:.6,f(e,t){e.draw=`scope`,e.slow=1.5,t<.05&&(e.wipe=!0),e.N=.02}},{d:8.6,at:[...gx.map(e=>[e[3],t=>t.play(`boom`,{g:.22,rate:.55+S8(e[0])*.3})]),[vx,e=>{e.play(`alarm`,{g:.25}),e.play(`thunderA`,{g:.8,rate:.7})}],...[3,4,5,6].map(e=>[_x+e*.32,t=>t.play(`rwr`,{g:.16,rate:.8+e*.06})])],quiet:[_x,vx],mood:`missile`,tension:.6,snd:{jet:.3,wind:.15},f(e,t,n){e.ship(3,0),e.ground(120*t,215,0,1.1,1300,.9*y8(_x,6.5,t),22),e.km=35,e.draw=`ladder`,e.light(.5,1.3,[0,.8,.6]),e.U.uLine.value=.1,e.flame(1.2),e.sky(.5),e.net(t,120*t,215),e.Q=t>vx?.9*m8(-(t-vx)*5):0,e.jolt=t>vx?.8*m8(-(t-vx)*2):0,e.look([70,150,210],[6,11,74],[0,-60,-420],[0,-8,-260],y8(0,1,n),48)}},{d:4.6,at:[...[.05,.3,.5,.75,.95,1.2].map(e=>[e,t=>t.play(`ignite`,{g:.35,rate:.8+S8(e)*.5,out:!0})]),[.2,e=>e.play(`seek`,{g:.22})],[1.6,e=>e.play(`seek`,{g:.22,rate:1.3})],[2.9,e=>e.play(`seek`,{g:.25,rate:1.7})]],mood:`missile`,tension:1,snd:{scram:.5},f(e,t,n){e.ship(3,0),e.ground(6e3+260*t,760,0,1.2,2200,.5,80),e.light(.14,1.2,[.5,.7,.3]),e.U.uLine.value=.06,e.tilt(-.25-.35*n),e.jolt=.3+.4*n,e.shots(0,t,260),e.look([26,92,34],[-16,62,30],[0,-40,-14],[0,-40,-6],y8(0,1,n),50)}},{d:5.2,at:[[1.25,e=>e.blast()],[2.15,e=>{e.blast(),e.jolt(1)}],[2.85,e=>e.blast()],[3.6,e=>{e.blast(),e.jolt(1),e.alarm()}],[.1,e=>e.play(`seek`,{g:.25,rate:2})]],mood:`missile`,tension:1,snd:{scram:.6,wind:.2},f(e,t,n){e.ship(3,0),e.ground(8e3+300*t,620,0,1.1,1700,.6,80);let r=e.shots(1,t,300);e.light(.12,1.2,[.1,.3,-.9]),e.U.uFlash.value=r*.75,e.U.uLine.value=.06,e.tilt(.5*s8(t*1.4+.4)),e.jolt=.35+r*1.5,e.Q=r*r*1.2,e.N=.04+r*.35,e.F=f8(0,r-.6)*.5,e.look([8,5.5,-37],[-7,3.5,-31],[0,-4.5,20],[0,-3.5,20],y8(0,1,n),52)}},{d:7.6,at:[[0,e=>e.play(`whoosh`,{g:.8,rate:.6})],[1.2,e=>e.creak(.7)],[2.6,e=>e.creak(.8)],[3.6,e=>e.slat(4)],...[0,1,2,3,4,5].map(e=>[4.05+e*.42,t=>t.slat(e===5?3:1+e%2)]),[6.75,e=>e.play(`heart`,{g:.9})]],mood:`high`,tension:.8,snd:{scram:.75,air:.3},f(e,t,n){let r=y8(0,4.2,t);e.ship(4,0),e.light(.1,.35,[.5,.7,.2]),e.U.uHeat.value=.15+.95*r,e.U.uLine.value=.1,e.air(.22+.8*r),e.sky(.35),e.jolt=.12+.35*r,e.F=.07*r,e.N=.05*r,e.draw=`slats`,e.look([-6.4,2.2,-28.5],[-3.6,1,-26],[.2,-.3,-15],[.4,-.4,-16],y8(0,1,n),38)}},{d:5.6,quiet:[5,5.6],at:[[.55,e=>e.play(`slew`,{g:.35})],...[1.3,2.7,4.1].flatMap(e=>[[e,e=>e.shutter()],[e+.42,e=>e.play(`hook`,{g:.55,rate:.8})]])],mood:`high`,f(e,t){e.snap=!0}},{d:7.4,say:[`b3`,.9],at:[[0,e=>e.play(`relay`,{g:.4,rate:.6})],[1,e=>e.heart()],[2.6,e=>e.heart()],[4.2,e=>e.heart()],[5.8,e=>e.heart()]],mood:`climb`,f(e,t,n){e.zero();let r=.5+.5*s8(t*1.1-1);e.lamp(99,1,0,[b8(-.9,.7,y8(0,1,n)),.45,.5]),e.U.uKey.value=(.3+.75*r)*y8(0,.8,t),e.U.uRim.value=.35*y8(0,.8,t),e.U.uLine.value=.1;let i=b8(-.75,-.28,y8(0,1,n)),a=b8(46,31,y8(0,1,n));e.look([s8(i)*a,5,c8(i)*a],[s8(i)*a,4,c8(i)*a],[0,1,0],[0,.5,0],n,32)}},{d:5.6,at:[[.7,e=>{e.play(`blast`,{g:.5,rate:.5}),e.play(`whoosh`,{g:.5,rate:.5})}],[4.3,e=>{e.play(`relay`,{g:.7,rate:.55}),e.play(`dull`,{g:.4})}]],hiss:.5,mood:`high`,f(e,t,n){let r=f8(0,t-.7);e.ship(3,0),e.sky(.3),e.light(.3,.9,[.4,.8,-.2]),e.U.uLine.value=.1,e.U.uDis.value=v8(r/1.7),e.dustGo(r),e.F=.5*m8(-r*8)*(r>0),e.look([-24,21,-34],[-28,25,-36],[0,0,2],[0,0,6],n,36),e.pow(t<4.75?1:f8(.0015,1-y8(4.75,5.05,t)),t<4.3?1:f8(.0012,1-y8(4.3,4.5,t))),e.spot=y8(4.95,5.2,t),t>5.25&&(e.dead=1)}}],bx=yx.map((e,t)=>yx.slice(0,t).reduce((e,t)=>e+t.d,0)),xx=class{constructor(e,t,n){this.g=e,this.r=t,this.plane=n,this.on=!1}preload(){this.img||(this.img=new Image,this.img.src=`./brief/target.jpg`)}mat(e,t={},n={}){return new Et({vertexShader:e.v,fragmentShader:e.f,uniforms:{...this.U,...Object.fromEntries(Object.entries(n).map(([e,t])=>[e,{value:t}]))},...t})}build(){let e=this.scene=new Si,t=this.plane,n={transparent:!0,blending:2,depthWrite:!1},r=(e,t)=>{for(let n in t)e.setAttribute(n,new B(t[n][0],t[n][1]));return e};this.cam=new bn(30,1,.4,9e3),this.U={uCfg:t.uCfg,uSlide:{value:0},uT:{value:0},uL:{value:_8(0,1,0)},uPx:{value:2}};for(let e of[`uSlit`,`uSlW`,`uSl`,`uKey`,`uRim`,`uHeat`,`uDis`,`uFlash`,`uLine`,`uGo`,`uY`,`uK`,`uAmp`])this.U[e]={value:0};this.all={};let i=t=>{let n=this.all[t]=new z;return e.add(n),n},a=i(`ship`),o=(e,t,n)=>{let r=e*se(t);return[r,n?de(t,r):ce(r,t),t]},s=[],c=[];for(let e of[1,0]){let t=s.length/3;for(let t=0;t<=150;t++)for(let n=0;n<=44;n++)s.push(...o(n/44*2-1,-21.580000000000002+(38.8-.03)*t/150,e));for(let e=0;e<150;e++)for(let n=0;n<44;n++){let r=t+e*45+n;c.push(r,r+1,r+44+1,r+1,r+44+2,r+44+1)}}let l={side:2,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2},u={v:ax.v,f:ax.l},d=r(new di,{position:[s,3]});d.setIndex(c);let f=(e,t=a)=>(e.frustumCulled=!1,t.add(e),e);f(new H(d,this.mat(ax,l,{uHull:1,uRed:0,uSeam:1})));let p=[],m=(e,t)=>p.push(...e,...t);for(let e of[1,0]){for(let t=-21.580000000000002;t<w8;t+=t<-10?.9:1.25)for(let n=0;n<44;n++)m(o(n/22-1,t,e),o((n+1)/22-1,t,e));for(let t of[-1,-.75,-.5,-.25,0,.25,.5,.75,1])for(let n=0;n<130;n++)m(o(t,-21.580000000000002+(38.8-.03)*n/130,e),o(t,-21.580000000000002+(38.8-.03)*(n+1)/130,e))}f(new ye(r(new di,{position:[p,3]}),this.mat(u,n,{uHull:1,uRed:0,uA:.6}))),this.twins=[];let h=new Map,g={},_=e=>g[e]??=[this.mat(ax,l,{uHull:0,uRed:e,uSeam:0}),this.mat(u,n,{uHull:0,uRed:e,uA:1})],v=(e,t,n)=>{for(let r of e)r?.traverse?.(e=>{let r=(e.geometry?.index?.count??e.geometry?.attributes.position?.count??0)/3,i=[e.material].flat()[0];if(!e.isMesh||r<2||r>24e3||i.blending===2)return;h.has(e.geometry)||(e.geometry.computeBoundingSphere(),h.set(e.geometry,n||e.geometry.boundingSphere.radius>.5?new gr(e.geometry,n?34:48):null));let a=h.get(e.geometry);if(!a)return;let o=i.color,s=_(n&&o&&o.r>o.g*2.5?1:0);for(let r of[new H(e.geometry,s[0]),new ye(a,s[1])])r.matrixAutoUpdate=!1,f(r,t),this.twins.push([r,e,n])})};v([...t.ngs,t.engine,...t.stow.scoops.map(e=>e.E),...t.stow.canards.map(e=>e.o),...t.fins,t.armour.group,t.split.sled,t.split.tub,...t.split.band,t.gear,...t.gdoors.map(e=>e.o)],a,!1),i(`zero`),this.join=()=>(this.sw=this.g.secret.sw)?(this.join=null,v([this.sw],this.all.zero,!0),!0):!1,this.join(),this.big=new ii().makeScale(170,170,170).setPosition(0,1.2,0),this.swi=new ii,this.inv=new ii;{let e=[],t=[];for(let n=0;n<26e3;n++){let r=C8+38.8*h8(S8(n*1.7+.3)),i=S8(n*2.3+5)*2-1;e.push(...o(i,v8(r,-21.580000000000002,17.18),n&1)),t.push(S8(n*3.1)*2-1,(n&1?1:-1)*S8(n*4.7),S8(n*5.9)*2-1)}this.dust=f(new Ci(r(new di,{position:[e,3],aV:[t,3]}),this.mat(ox,n,{uHull:1,uGo:0})),i(`dust`))}{let e=[],t=[];for(let n=0;n<260;n++){let r=n%3?1:0,i=(S8(n)*2-1)*.98,a=.05+.5*S8(n+50)**2,s=S8(n+90),c=S8(n+130),l=e=>{let t=v8(e,-21.55,17.099999999999998),n=o(i,t,r);return[n[0]*(1+a*.1),n[1]+(r?1:-1)*a*(.25+(t-C8)*.05),e]};for(let n=0;n<46;n++){let r=-22.1+n*1.1;e.push(...l(r),...l(r+1.1)),t.push(n*1.1,s,c,(n+1)*1.1,s,c)}}this.flowM=this.mat(sx,n,{uHull:1,uA:1}),f(new ye(r(new di,{position:[e,3],aS:[t,3]}),this.flowM),i(`air`))}{let e=i(`flame`);this.flameM=this.mat(cx,{...n,side:2},{uA:1});for(let t of[-1.5,1.5])for(let n of[.75,.4]){let r=new Ce(n,n*.25,20,14,24,!0);r.rotateX(-l8/2),r.translate(0,0,10),f(new H(r,this.flameM),e).position.set(t,.15,16.8)}a.add(e)}{let e=[],t=[],a=[];for(let n=0;n<230;n++)for(let r=0;r<=190;r++){let i=r/190*2-1;if(e.push(1700*i*(.45+.55*u8(i)),0,500-n*13),r<190){let e=n*191+r;t.push(e,e+1),n<229&&a.push(e,e+1,e+190+1,e+1,e+190+2,e+190+1)}}let o=r(new di,{position:[e,3]}),s=o.clone(),c=i(`land`),u={v:lx,f:ux},d={uDZ:13,uA:1,uFar:900,uFire:0};o.setIndex(a),s.setIndex(t),f(new H(o,this.mat(u,{...l,polygonOffsetFactor:2,polygonOffsetUnits:4},{...d,uSolid:1})),c),this.landM=this.mat(u,n,{...d,uSolid:0}),f(new ye(s,this.landM),c)}let y=(e,t)=>this.mat({v:fx.v,f:fx.f.replace(`COL`,e)},n,{uA:1,uRev:9,...t}),b=`I,0.,0.`;{let e=[],t=[];for(let n=0;n<1100;n++){let r=S8(n)*6.283,i=S8(n+.5)**1.4*.95-.1,a=h8(1-i*i);e.push(c8(r)*a*5e3,i*5e3,s8(r)*a*5e3),t.push(.15+.85*S8(n+3)**5,0)}this.starM=y(`0.,I,0.`),f(new Ci(r(new di,{position:[e,3],aI:[t,2]}),this.starM),i(`sky`))}{this.globeM=this.mat(px,{},{uA:1});let e=f(new H(new _r(4e3,220,160),this.globeM),i(`globe`));e.position.y=-4150,e.renderOrder=-1,this.hazeM=this.mat(mx,{depthWrite:!1},{uA:1});let t=f(new H(new wt(150,74),this.hazeM),i(`haze`));t.position.set(0,-7,70),t.rotation.y=l8,t.renderOrder=-1}{let e=i(`net`);this.domes=gx.map(([t,r,i],a)=>{let o=new _r(1,72,24,0,l8*2,0,l8/2),s=this.mat(dx,{...n,side:2},{uOn:0,uHot:0,uSeed:S8(a)}),c=f(new H(o,s),e);return c.position.set(t,20,r),c.scale.setScalar(i),s.uniforms}),this.wires=gx.slice(1).map(([t,n],i)=>{let[a,o]=gx[f8(0,i-i%2)],s=[],c=[];for(let e=0;e<60;e++)for(let r of[e/60,(e+1)/60])s.push(b8(a,t,r),24+680*r*(1-r),b8(o,n,r)),c.push(1,r);let l=y(b);return f(new ye(r(new di,{position:[s,3],aI:[c,2]}),l),e),l.uniforms})}{let e=i(`shots`),t=this.nM=18,n=this.nT=70,a=this.trail=r(new di,{position:[new Float32Array(t*n*3*2*3),3],aI:[new Float32Array(t*n*3*2*2),2]});f(new ye(a,y(b)),e);let o=this.heads=r(new di,{position:[new Float32Array(t*3),3],aI:[new Float32Array(t*2),2]});this.headM=y(`I*1.2,I*.8,0.`),f(new Ci(o,this.headM),e);let s=this.sparks=r(new di,{position:[new Float32Array(t*90*6),3],aI:[new Float32Array(t*90*4),2]});f(new ye(s,y(`I,I*.55,0.`)),e)}{let e=this.g.stores;this.kitU={};for(let t of[`decoy`,`lens`,`radar`,`gas`]){let r=this.kitU[t]={uKey:{value:1},uRim:{value:.6},uLine:{value:.1}},i=e=>{let t=this.mat(e,e===ax?l:n,{uHull:0,uRed:0,uA:1,uSeam:0});return Object.assign(t.uniforms,r),t},o=[i(ax),i(u)],s=e[t];s.traverse(e=>{let n=e.geometry;if(e.isMesh&&n&&[e.material].flat()[0].blending!==2)for(let r of[new H(n,o[0]),new ye(new gr(n,40),o[1])])r.matrixAutoUpdate=!1,f(r,a),this.twins.push([r,e,t,s])})}this.puffs=[-1,1,0].map(t=>{let i=[],o=[];for(let{x:n,z:r}of e.noz){if(Math.sign(n)!==t)continue;let e=de(r,n);for(let t=0;t<170;t++){let a=S8(t+r)*6.283,s=h8(S8(t*3+r))*.62,c=3.6+2*S8(t+9),l=S8(t*7+r);for(let t=0;t<10;t++)for(let u of[t/10,(t+1)/10])i.push(n+c8(a)*s*(.1+u*u*2.2),e+u*c,r+s8(a)*s*(.1+u*u*2.2)+u*u*2.4),o.push(u*30,l,1)}}let s=this.mat(sx,n,{uHull:0,uA:0});return f(new ye(r(new di,{position:[i,3],aS:[o,3]}),s),a)})}this.c2=document.createElement(`canvas`),this.c2.id=`brief`,document.body.append(this.c2),this.x=this.c2.getContext(`2d`),this.c3=document.createElement(`canvas`),this.y=this.c3.getContext(`2d`),this.tx=new yr(this.c3),this.tx.generateMipmaps=!1,this.tx.minFilter=tr;let x=()=>new ei(8,8,{type:tn,depthBuffer:!1});this.R={s:new ei(8,8,{type:tn,samples:4}),p:x(),q:x(),b:x(),c:x(),d:x(),e:x()};let S=(e,t)=>new Et({vertexShader:tx,fragmentShader:e,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(t).map(([e,t])=>[e,{value:t}]))}),C=()=>new yt;this.M={keep:S(rx.keep,{a:null,b:null,c:this.tx,k:C()}),blur:S(rx.blur,{a:null,d:C()}),glass:S(rx.glass,{a:null,b:null,c:null,S:C(),P:C(),T:0,L:1,N:0,Q:0,F:0})},this.qs=new Si,this.qm=new H(new wt(2,2),this.M.keep),this.qm.frustumCulled=!1,this.qs.add(this.qm),this.qc=new bi(-1,1,1,-1,0,1)}start(e){this.scene||this.build(),this.done=e,this.on=!0,this.g.phase=`brief`,this.g.view=`cine`,document.body.classList.add(`brief`),this.c2.style.display=`block`,this.hush(),this.go(0)}hush(){this.stopV?.(),this.stopV=this.line=null}go(e,t=0){if((e=f8(0,e))>=yx.length)return this.end();this.i=e,this.t=t,this.was=t-1e-4,this.said=!1}at(e,t,n=3){this.go(e,t),this.said=!0;for(let e=0;e<n;e++)this.wipe=!e,this.t=t,this.was=t,this.frame(1e-4)}rest(){this.kitOut&&this.stow();let e=this.plane;e.snap=!0,e.gearT=1,e.canopyT=1,this.pull(0,0,0),e.update(.001,this.g.t,{thr:0,mode:0,spool:0,heat:0,gear:1,stage:0,canopy:1,wheel:0})}ready(){this.preload(),this.build();let e=this.r;e.setRenderTarget(this.R.s);let t=e.compileAsync(this.scene,this.cam);return e.setRenderTarget(null),Promise.race([t,new Promise(e=>setTimeout(e,4e3))]).catch(()=>{})}end(e=!1){if(!this.on)return;this.hush(),this.on=!1,document.body.classList.remove(`brief`);let t=this.g.audio;if(this.rest(),this.still=!1,t.still?.(!1),t.unfollow?.(.3),t.score?.mute(!1),t.hiss?.(0),t.on)for(let e in t.loops)t.to(t.loops[e].g,0,.2);this.c2.style.display=`none`,this.done(e)}key(e){if(e===`Enter`||e===`Escape`)return this.end();if(e===`Space`||e===`ArrowRight`)return this.hush(),this.go(this.i+1);if(e===`ArrowLeft`)return this.hush(),this.go(this.i-1)}show(e){this.all[e].visible=!0}ship(e,t,n=0){this.show(`ship`),this.want={stage:e,gear:t,open:n}}reshape(e){let t=[[0,.3],[0,.3],[.06,1],[0,.3],[.14,.94],[.1,.6],[.1,.7],[.34,.84],[0,.3]];this.ship(e<.5?1:3,0),this.want.shape=ge[1].map((n,r)=>{let[i,a]=t[r],o=r===2?y8(i,a,e):v8((e-i)/(a-i));return b8(n,ge[3][r],o)})}zero(){(!this.join||this.join())&&this.show(`zero`)}lamp(e,t,n,r){let i=this.U;i.uSlit.value=e,i.uSlW.value=t,i.uSl.value=n,i.uL.value.set(...r).normalize()}light(e,t,n){let r=this.U;r.uKey.value=e,r.uRim.value=t,r.uL.value.set(...n).normalize()}tilt(e,t=0){this.all.ship.rotation.set(t,0,e)}sky(e){e>0&&this.show(`sky`),this.starM.uniforms.uA.value=e}globe(e){e>0&&this.show(`globe`),this.globeM.uniforms.uA.value=e}haze(e){this.show(`haze`),this.hazeM.uniforms.uA.value=e}flame(e){this.all.flame.visible=!0,this.flameM.uniforms.uA.value=e}air(e){this.show(`air`),this.flowM.uniforms.uA.value=e}dustGo(e){this.show(`dust`),this.dust.material.uniforms.uGo.value=e}ground(e,t,n,r,i,a=0,o=70){this.show(`land`);let s=this.U;s.uAmp.value=o,s.uGo.value=e,s.uY.value=t,s.uK.value=n;let c=this.landM.uniforms;c.uA.value=r,c.uFar.value=i,c.uFire.value=a}pow(e,t){this.P=[f8(.0012,e),f8(.0012,t)]}look(e,t,n,r,i,a){let o=x8(e,t,i),s=x8(n,r,i),c=this.t,l=this.jolt||0,u=g8(o[0]-s[0],o[1]-s[1],o[2]-s[2])*.012*l,d=e=>s8(c*e)+s8(c*e*1.73+1);this.view={p:o,q:[s[0]+d(41)*u,s[1]+d(53)*u,s[2]],fov:a,roll:d(37)*.006*l}}net(e,t,n){this.show(`net`),this.all.net.position.set(0,-n,t),this.domes.forEach((t,n)=>{t.uOn.value=y8(gx[n][3],gx[n][3]+1.3,e),t.uHot.value=y8(0,.22,e-_x-n*.32)}),this.wires.forEach((t,n)=>{t.uRev.value=v8((e-_x-n*.32)/.34),t.uA.value=e>_x+n*.32?.8:0})}rocket(e,t,n){let r=n=>S8(t*13.7+n+e*50),i=e?2+.5*r(1):3.7+r(1)*.6,a=n/i,o=e?[(r(2)-.5)*420,-620,300+260*r(3)]:[(r(2)-.5)*760,-760,(r(3)-.62)*640],s=e?[(r(4)-.5)*34,-5-9*r(5),34+26*r(6)]:[(r(4)-.5)*46,-46-34*r(5),22+40*r(6)],c=d8(a,1);return{u:a,D:i,p:[b8(o[0],s[0],c**1.4)+s8(c*9+t)*7*c*(1-c),b8(o[1],s[1],1-(1-c)**1.5),b8(o[2],s[2],c**1.8)]}}shots(e,t,n){this.show(`shots`);let r=this.trail.attributes,i=this.heads.attributes,a=this.sparks.attributes,o=0,s=0,c=0;r.aI.array.fill(0),i.aI.array.fill(0),a.aI.array.fill(0);for(let l=0;l<this.nM;l++){let u=t-(e?-1+l*.24:l*.15-.2);if(u<0){o+=this.nT*6,s+=180;continue}let d=this.rocket(e,l,u),f=d8(u,d.D),p=(t,r)=>{let i=f*(1-(t/this.nT)**1.3),a=this.rocket(e,l,i).p,o=u-i,s=.35+o*1.6;return[a[0]+s8(i*23+r*2.1)*s*(r?1:.2),a[1]+c8(i*19+r*2.1)*s*(r?1:.2),a[2]+n*o*.55,m8(-o*.34)*(r?.75:1.7)]};for(let e=0;e<3;e++)for(let t=0;t<this.nT;t++)for(let n of[t,t+1]){let t=p(n,e);r.position.setXYZ(o,t[0],t[1],t[2]),r.aI.setXY(o++,t[3],0)}d.u<1&&(i.position.setXYZ(l,...d.p),i.aI.setXY(l,1.2,0));let m=u-d.D;if(m>0&&m<1.4){c=f8(c,m8(-m*6));for(let e=0;e<90;e++){let t=S8(e+l*9)*6.283,r=S8(e*3+l)*2-1,i=h8(1-r*r),o=(6+34*S8(e*7+l))*(1-m8(-m*4)),c=o*(.55+.3*m8(-m*3)),u=m8(-m*2.8)*1.4;for(let e of[o,c])a.position.setXYZ(s,d.p[0]+c8(t)*i*e,d.p[1]+r*e,d.p[2]+s8(t)*i*e+n*.4*m),a.aI.setXY(s++,u,0)}}else s+=180}for(let e of[r,i,a])e.position.needsUpdate=e.aI.needsUpdate=!0;return c}kits(e){let t=this.g.stores,n=2.2,r=d8(4,p8(e/n)),i=e-r*n,a=i/n,o=[`none`,`decoy`,`lens`,`radar`,`gas`][r],s=this.U;this.ship(r?1:3,0),this.kit=o,this.lamp(99,1,0,{lens:[.62,.55,.55],radar:[.86,.42,-.3]}[o]||[-.45,.8,.4]);for(let e of[`lens`,`radar`])this.kitU[e].uLine.value=e===`radar`?.45:.3;if(s.uRim.value=.2,s.uLine.value=.045,s.uKey.value=.05,this.draw=`five`,r&&i<.09&&(this.N+=.1,this.Q+=.5),o===`none`){let e=y8(.35,1.5,i);s.uHeat.value=.75*(1-e),s.uKey.value=.05+.3*e,s.uRim.value=.5,this.air(1.1*e),this.look([-4.6,1.5,-29],[-3.2,1.3,-26.8],[0,-.5,-19],[0,-.4,-18],a,34)}if(o===`decoy`){let e=y8(.75,2.2,i);t.decoy.userData.open(y8(.5,1.6,i)),this.lift=[0,2.6*e,-3.5*e*e],this.look([-11.5,6.2,-10],[-14,7.6,-7],[0,1.4,3],[0,2.4,1],a,50)}if(o===`lens`&&(t.lens.userData.open(y8(.35,1.7,i),1),this.look([5.4,4.6,7.6],[3.6,3.5,5.6],[.35,1.1,3.2],[.45,1.1,3.4],y8(0,1,a),34)),o===`radar`&&(t.radar.userData.open(y8(.15,1.6,i)),this.look([7.4,4,-8.5],[6.2,3.4,-5.5],[0,1.5,2.2],[0,1.6,2.6],a,42)),o===`gas`){let e=p8((i-.15)/.45),t=(i-.15)%.45,n=i>.15?m8(-t*4.5)*7:0;this.puffs.forEach((t,r)=>{t.visible=!0,t.material.uniforms.uA.value=r===2?n*.7:(e&1)===r?n:0}),this.tilt((e&1?1:-1)*.1*s8(v8(t/.45)*l8)*(i>.15)),this.look([-8,8.5,21],[-6,8,19],[0,0,3],[0,.6,3],a,44)}}stow(){let e=this.g.stores;this.kitOut=!1;for(let t of[`decoy`,`lens`,`radar`])e[t].userData.open(e[t].userData.k||0,e[t].userData.s)}frame(e){let t=this.g,n=t.audio,r=innerWidth,i=innerHeight,a=d8(2,devicePixelRatio||1);if(e>5e-4){let t=n.lag?.(bx[this.i]+this.t+e)||0;u8(t)<1.5&&(e=f8(.001,e+(t>.08?t:t*.1)))}if(this.t+=e,this.t>=yx[this.i].d){let e=this.t-yx[this.i].d,t=this.i+1;if(t>=yx.length)return this.end(!0);this.go(t,d8(e,n.film?1.5:.05)),this.was=-.001}let o=yx[this.i],s=this.t,c=this.U;for(let[e,t]of o.at||[])e>this.was&&e<=s&&n.on&&t(n);if(this.was=s,o.say&&!this.said&&s>=o.say[1]){let e=n.tell?.(o.say[0]);(e||s>o.say[1]+1.2)&&(this.said=!0,this.stopV=e?.stop,this.line={k:o.say[0],t:0,d:(e?.d??2.6)+.5})}this.line&&(this.line.t+=e)>this.line.d&&(this.line=null),e>5e-4?n.follow?.(bx[this.i]+s,.6):n.unfollow?.(.05);{let e=o.quiet,t=!!e&&s>=e[0]&&s<e[1];t!==!!this.still&&(this.still=t,n.still?.(t))}if(n.on){n.inside=!1,n.to(n.outF.frequency,18e3),n.to(n.engF.frequency,2600),n.to(n.engG.gain,1),n.to(n.duck.gain,1);for(let e in n.loops)n.to(n.loops[e].g,o.snd?.[e]??0,.12);n.hiss(o.hiss||0),n.score.update(n.c.currentTime,{level:+!!o.mood,mood:o.mood||`high`,tension:o.tension||0})}for(let e in this.all)this.all[e].visible=!1;for(let e of[`uSl`,`uKey`,`uRim`,`uHeat`,`uDis`,`uFlash`,`uLine`])c[e].value=0;c.uSlit.value=99,c.uSlW.value=1,c.uT.value=s,this.all.ship.rotation.set(0,0,0),this.P=[1,1],this.N=this.Q=this.F=this.jolt=this.dead=this.spot=0,this.slow=0,this.draw=this.want=this.view=this.kit=this.lift=null,this.snap=!1;for(let e of this.puffs)e.visible=!1;this.kitOut&&!o.five&&this.stow(),o.f(this,s,v8(s/o.d));let l=this.i&&s<.09?1:0;this.N+=l*.1,this.Q+=l*.5,this.kit&&(this.kitOut=!0);let u=this.plane;if(this.want){let n=this.want;u.snap=!0,u.gearT=n.gear,u.canopyT=n.open,u.update(f8(e,1e-4),t.t,{thr:0,mode:0,spool:0,heat:0,gear:n.gear,stage:n.stage,shape:n.shape,canopy:n.open,wheel:0,speed:0}),c.uSlide.value=u.slide,u.group.updateMatrixWorld(!0),this.inv.copy(u.group.matrixWorld).invert()}if(this.all.zero.visible&&(this.pull(0,0,0),this.sw.updateWorldMatrix(!0,!0),this.swi.copy(this.sw.matrixWorld).invert().premultiply(this.big)),this.want||this.all.zero.visible)for(let[e,t,n,r]of this.twins){let i=r?this.kit===n:n?this.all.zero.visible:!!this.want,a=t;for(;i&&a&&a!==u.group&&a!==this.sw&&a!==r;)i=a.visible,a=a.parent;if(e.visible=i,i){if(e.matrix.multiplyMatrices(n===!0?this.swi:this.inv,t.matrixWorld),r&&this.lift){let t=e.matrix.elements;for(let e=0;e<3;e++)t[12+e]+=this.lift[e]}e.matrixWorldNeedsUpdate=!0}}let d=this.cam,f=this.view;f&&(d.fov=f.fov*f8(1,1.5/(r/i))**.8,d.aspect=r/i,d.position.set(...f.p),d.up.set(0,+!f.down,f.down?-1:0),d.lookAt(...f.q),d.rotateZ(f.roll||0),d.updateProjectionMatrix(),d.updateMatrixWorld(!0)),(this.c2.width!==Math.round(r*a)||this.c2.height!==Math.round(i*a))&&(this.c2.width=Math.round(r*a),this.c2.height=Math.round(i*a));let p=d8(1.5,a),m=Math.round(r*p),h=Math.round(i*p),g=this.R;if(this.c3.width!==m||this.c3.height!==h){this.c3.width=m,this.c3.height=h,this.tx.dispose();for(let e of`spq`)g[e].setSize(m,h);for(let e of`bc`)g[e].setSize(m>>2,h>>2);for(let e of`de`)g[e].setSize(m>>4,h>>4)}c.uPx.value=1.6*p*i/810,this.headM.uniforms.uPx={value:7*p*i/810};let _=this.L=d8(1,r/i/2.2),v=this.y;v.setTransform(p,0,0,p,0,0),v.clearRect(0,0,r,i),this.draw&&this[this.draw](v,s,r,i,i*_,e),this.words(r,i,a),this.render(r,i,e)}pull(e,t,n){let r=this.g.secret;r.wireA&&(r.wireA.visible=!e,r.wireB.visible=!!e,r.cap.rotation.x=-2*t,r.lever.rotation.x=.42-.84*n)}render(e,t,n){let r=this.r,i=this.R,a=this.M,o=r.autoClear,s=r.getClearColor(new V),c=r.getClearAlpha();r.setRenderTarget(i.s),r.autoClear=!1,r.setClearColor(0,1),r.clear(),r.render(this.scene,this.cam);let l=(e,t,n)=>{for(let t in n)e.uniforms[t].value=n[t];this.qm.material=e,r.setRenderTarget(t),r.render(this.qs,this.qc)},u=(e,t,n)=>{a.blur.uniforms.d.value.set(1.6/t.width,0),l(a.blur,t,{a:e.texture}),a.blur.uniforms.d.value.set(0,1.6/t.height),l(a.blur,n,{a:t.texture})};this.tx.needsUpdate=!0,a.keep.uniforms.k.value.set(m8(-n*(this.slow||24)),m8(-n*(this.slow?11:15))).multiplyScalar(+!this.wipe),this.wipe=!1,l(a.keep,i.q,{a:i.s.texture,b:i.p.texture}),[i.p,i.q]=[i.q,i.p],u(i.p,i.b,i.c),u(i.c,i.d,i.e);let d=a.glass.uniforms;d.S.value.set(e,t),d.P.value.set(...this.P),l(a.glass,null,{a:i.p.texture,b:i.c.texture,c:i.e.texture,T:this.g.t%600,L:this.L,N:this.dead?0:this.N,Q:this.Q,F:this.F}),this.dead&&(r.setRenderTarget(null),r.clear()),r.setClearColor(s,c),r.autoClear=o}trace(e,t,n,r){let i=r/810,a=r/2,o=hx.reduce((e,[n])=>f8(e,y8(n-.02,n+.06,t)*(1-y8(n+.3,n+.52,t))),0),s=y8(5.9,6.3,t);e.strokeStyle=T8,e.lineWidth=2.2*i,e.globalAlpha=y8(.3,.5,t),e.beginPath();for(let r=0;r<=n;r+=2){let c=r/n*2-1,l=m8(-c*c*5),u=c*60+t*40,d=(s8(u)*.5+s8(u*2.31+t*9)*.3+s8(u*5.7-t*31)*.25)*l*o*260*i*(.6+.4*s8(t*47))+(S8(r+p8(t*60))-.5)*(2+5*o)*i;e.lineTo(r,a+d*(1-s))}e.stroke(),e.globalAlpha=1}scope(e,t,n,r,i,a){let o=r/810,s=n*.34,c=r*.62,l=n*.62,u=2*l8/1.75,d=e=>-2.35+(e-.95)*u,f=d(t),p=d(f8(0,t-f8(a,.012)))-.006,m=(e,t)=>[s+c8(e)*t,c+s8(e)*t];e.lineWidth=1.2*o,e.strokeStyle=T8,e.globalAlpha=.13;for(let t=1;t<7;t++)e.beginPath(),e.arc(s,c,l*t/6,0,7),e.stroke();e.beginPath();for(let t=0;t<12;t++){let n=t*l8/6;e.moveTo(...m(n,l*.04)),e.lineTo(...m(n,l))}e.stroke(),e.globalAlpha=.3,e.fillStyle=T8,e.beginPath(),e.moveTo(s,c),e.arc(s,c,l*1.4,p,f),e.fill(),e.globalAlpha=1;let h=e=>{let t=(e-p)%(2*l8);return t<0&&(t+=2*l8),t<f-p};for(let t=0;t<260;t++){let n=S8(t)*2*l8,r=l*(.05+.9*S8(t+40)**1.8);h(n)&&(e.globalAlpha=.5+.5*S8(t+80),e.lineWidth=(2+4*S8(t+9))*o,e.beginPath(),e.arc(s,c,r,n-.01,n+.012),e.stroke())}let g=e=>m(-2.35+[0,.92,1.75,2.5][e],l*[.8,.52,.36,.47][e]),_=[0,1,2,3].filter(e=>t>=.95+(e*2*l8+[0,.92,1.75,2.5][e])/u),v=_.length;for(let n of _){let r=t-(.95+(n*2*l8+[0,.92,1.75,2.5][n])/u),[i,a]=g(n);if(r<.1&&(e.globalAlpha=1,e.fillStyle=T8,e.beginPath(),e.arc(i,a,11*o,0,7),e.fill()),n){let[t,s]=g(n-1),c=y8(0,.25,r);e.globalAlpha=.55,e.setLineDash([3*o,8*o]),e.strokeStyle=v>2?E8:T8,e.lineWidth=1.6*o,e.beginPath(),e.moveTo(t,s),e.lineTo(b8(t,i,c),b8(s,a,c)),e.stroke(),e.setLineDash([])}if(n===v-1&&n>1){let t=b8(150,26,y8(0,.35,r))*o;e.globalAlpha=r%.3<.2||r<.35?1:.35,e.strokeStyle=E8,e.lineWidth=3*o,e.beginPath();for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.moveTo(i+n*t,a+r*t*.45),e.lineTo(i+n*t,a+r*t),e.lineTo(i+n*t*.45,a+r*t);e.stroke()}}e.globalAlpha=1}slats(e,t,n,r,i){{let i=y8(1.8,4.6,t)*.92,a=e.createRadialGradient(n*.42,r*.5,0,n*.42,r*.5,n*b8(.25,.85,y8(1.8,5,t)));a.addColorStop(0,`rgba(0,255,0,${i})`),a.addColorStop(.45,`rgba(0,255,0,${i*.45})`),a.addColorStop(1,`rgba(0,255,0,${i*.12})`),e.fillStyle=a,e.fillRect(0,0,n,r)}let a=(r-i)/2-2,o=(i+4)/6;for(let r=0;r<6;r++){let s=v8((t-3.7-r*.42)/.36),c=s*s;if(s<=0)continue;let l=a+i+4-(r+1)*o,u=b8(a-o*1.1,l,c);e.fillStyle=`#000`,e.fillRect(0,u,n,o+1);let d=1-y8(5.7,6.6,t);e.fillStyle=T8,e.globalAlpha=(s<1?.95:.3)*d,e.fillRect(0,u+o-3,n,s<1?3:1.5),e.globalAlpha=.1*d,e.fillRect(0,u+2,n,1),e.globalAlpha=1}t>6.6&&(e.fillStyle=`#000`,e.fillRect(0,0,n,r))}ladder(e,t,n,r,i){let a=r/810,o=n-118*a,s=r/2,c=i*.33,l=this.km,u=9*a;e.strokeStyle=e.fillStyle=T8,e.lineWidth=1.6*a,e.save(),e.beginPath(),e.rect(o-60*a,s-c,150*a,c*2),e.clip(),e.globalAlpha=.55,e.beginPath();for(let t=Math.ceil(l-c/u);t<=l+c/u;t++){if(t<0)continue;let n=s+(l-t)*u;e.moveTo(o,n),e.lineTo(o+(t%5?10:24)*a,n)}e.stroke(),e.restore(),e.globalAlpha=1,e.beginPath(),e.moveTo(o-8*a,s),e.lineTo(o-22*a,s-8*a),e.lineTo(o-22*a,s+8*a),e.fill(),e.font=`400 ${30*a}px "PT Mono", monospace`,e.textAlign=`right`,e.textBaseline=`middle`,e.fillText(Math.round(l)+(this.g.guide?` km`:` км`),o-32*a,s+1),e.textBaseline=`alphabetic`}five(e,t,n,r,i){let a=r/810,o=d8(4,p8(t/2.2));e.strokeStyle=e.fillStyle=T8,e.lineWidth=1.6*a;for(let t=0;t<5;t++){let s=n/2+(t-2)*30*a,c=r/2+i/2-32*a;e.globalAlpha=t===o?1:.35,e.strokeRect(s-9*a,c-5*a,18*a,10*a),t===o&&e.fillRect(s-6*a,c-2*a,12*a,4*a)}e.globalAlpha=1}photo(e,t,n,r){let i=this.img,a=r*this.L,o=(r-a)/2,s=d8(r/810,n/1100),c=[1.3,2.7,4.1],l=[[600,930,1120],[1330,600,900],[1395,1060,640]],u=c.findLastIndex(e=>t>=e),d=u<0?9:t-c[u],f=u>=0&&d<(u>1?1.5:1);if(e.save(),e.beginPath(),e.rect(0,o,n,a),e.clip(),e.fillStyle=`#050505`,e.fillRect(0,o,n,a),!i?.naturalWidth||u>=0&&d<.07)return e.restore();let p=f?0:u<0?1-y8(0,1.15,t):y8(1,1.36,d),m=u<0?[820,1010,1300]:l[u],h=u<0?l[0]:l[d8(2,u+1)],g=u<0?1-p:p,_=x8(m,h,g),v=f?0:s8(l8*v8(g))*.9+(u<0?.3*p:0),y=_[2],b=y*a/n,x=v8(_[0]-y/2+(f?0:s8(t*31)*1.2),0,1792-y),S=v8(_[1]-b/2+(f?0:s8(t*27)*1.2),0,1792-b);if(v>.04){let t=this.zc??=document.createElement(`canvas`),r=Math.round(n/(1+v*9));t.width=r,t.height=Math.max(1,Math.round(r*a/n)),t.getContext(`2d`).drawImage(i,x,S,y,b,0,0,t.width,t.height),e.drawImage(t,0,o,n,a)}else e.drawImage(i,x,S,y,b,0,o,n,a);e.globalCompositeOperation=`lighter`,e.globalAlpha=f?.75:.3,e.drawImage(e.canvas,0,o*e.canvas.height/r,e.canvas.width,a*e.canvas.height/r,0,o,n,a),e.globalAlpha=1,e.globalCompositeOperation=`multiply`,e.fillStyle=f?`#f3eedd`:`#b9b7ab`,e.fillRect(0,o,n,a);let C=e.createRadialGradient(n/2,r/2,a*.2,n/2,r/2,n*.62);if(C.addColorStop(0,`#fff`),C.addColorStop(1,`#6a675e`),e.fillStyle=C,e.fillRect(0,o,n,a),!this.grain){let e=this.grain=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=t.createImageData(256,256);for(let e=0;e<65536;e++){let t=128+(Math.random()+Math.random()+Math.random()-1.5)*120;n.data.set([t,t,t,255],e*4)}t.putImageData(n,0,0)}e.globalCompositeOperation=`overlay`,e.globalAlpha=.34;let w=f?u*61:p8(Math.random()*256),T=f?u*97:p8(Math.random()*256);for(let t=-w;t<n;t+=256)for(let n=o-T;n<o+a;n+=256)e.drawImage(this.grain,t,n);if(e.globalCompositeOperation=`source-over`,e.globalAlpha=1,!f){e.strokeStyle=`#efe8d2`,e.lineWidth=2*s,e.globalAlpha=.8,e.beginPath();let t=120*s,i=n/2,a=r/2;for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.moveTo(i+n*t*1.4,a+r*t*.65),e.lineTo(i+n*t*1.4,a+r*t),e.lineTo(i+n*t*1.05,a+r*t);return e.moveTo(i-14*s,a),e.lineTo(i+14*s,a),e.moveTo(i,a-14*s),e.lineTo(i,a+14*s),e.stroke(),e.restore()}let E=66*s,D=a-E;e.strokeStyle=`rgba(240,236,220,.6)`,e.lineWidth=1.5*s,e.beginPath();for(let t of[.25,.5,.75])for(let r of[.25,.5,.75]){let i=t*n,a=o+r*D;e.moveTo(i-11*s,a),e.lineTo(i+11*s,a),e.moveTo(i,a-11*s),e.lineTo(i,a+11*s)}e.stroke(),e.fillStyle=`#0c0b09`,e.fillRect(0,o+D,n,E),e.fillStyle=`#d9d2ba`,e.font=`400 ${20*s}px "PT Mono", monospace`,e.textAlign=`left`;let O=`АФА-217  КАДР ${String(u+1).padStart(3,`0`)}  `,k=22*s,A=e.measureText(O).width,j=270*s;e.fillText(O,k,o+D+27*s),e.fillText(`Н=35.0км`,k+A+j+18*s,o+D+27*s),e.fillText(`СОВ. СЕКРЕТНО`,k+A,o+D+53*s),e.fillStyle=`#6d685a`,e.fillRect(k+A,o+D+11*s,j,20*s),e.fillRect(k,o+D+37*s,A-14*s,20*s);let ee=n/2,M=o+D/2,te=y8(.14,.36,d);te&&(e.strokeStyle=`rgba(190,28,20,.9)`,e.lineWidth=6*s,e.lineCap=`round`,e.beginPath(),e.ellipse(ee,M,120*s,104*s,.3,.2,.2+6.4*te),e.stroke(),e.lineCap=`butt`),[[[0,0,.24,.22]],[[-.03,-.13,.3,.15],[.02,.09,.34,.16]],[[.02,-.24,.42,.15],[-.03,-.02,.5,.17],[.04,.21,.38,.15]]][u].forEach(([t,r,i,a],o)=>{let s=y8(0,.09,d-.46-o*.08);s&&(e.fillStyle=`#070706`,e.fillRect(ee+(t-i/2)*n,M+(r-a/2)*D,i*n*s,a*D))}),e.restore()}words(e,t,n){let r=this.x,i=d8(t/1e3,e/1400),a=this.line;if(r.setTransform(n,0,0,n,0,0),r.clearRect(0,0,e,t),this.snap&&this.photo(r,this.t,e,t),!a||!this.g.guide)return;let o=t*(1-this.L)/2;r.globalAlpha=d8(1,a.t*5,(a.d-a.t)*4),r.font=`400 ${25*i}px "PT Mono", monospace`,r.textAlign=`center`,r.lineWidth=6*i,r.lineJoin=`round`,r.strokeStyle=`rgba(0,3,1,.9)`,r.fillStyle=`#cfe6d6`;let s=t-f8(34*i,o*.42);r.strokeText(ex[a.k],e/2,s),r.fillText(ex[a.k],e/2,s),r.globalAlpha=1}},Sx=1.6,Cx=.4,wx=45,Tx=90,Ex=60,e5=class{constructor(e){this.g=e,this.now=null,this.found=0,this.blind=null,this.t=0,this.rest=0}get ready(){return!this.blind&&this.rest<=0}jam(){let e=this.g,t=e.radar,n=this.blind?`Already jamming`:t?this.rest>0?`Jammer cooling. ${Math.ceil(this.rest)} s`:t.known?null:`Not located yet. Stay in the beam`:`No radar sees you`;if(n)return e.msg(n,4),e.audio.deny();this.blind=t,this.t=Tx,e.audio.clunk(),e.msg(`Jamming. That radar has lost you`,5)}get ears(){let e=this.g.f;return!(e.mode===2&&e.M>7.6)&&!e.up&&e.alt>9e3}update(e){let t=this.g,n=t.f;this.blind?(this.t-=e,this.t<=0&&(this.blind=null,this.rest=Ex,t.msg(`Jammer off, cooling`,4))):this.rest=Math.max(0,this.rest-e);let r=null,i=this.ears;if(n.alt>9e3||this.g.away())for(let t of[..._f,xf]){if(t.known)continue;if(t.ghost){G(n,t.guess)<t.r*.6&&(t.fix=(t.fix||0)+e/wx)>=1&&this.settle(t);continue}let a=G(n,t),o=a<t.r;if(!(!o&&(!i||a>t.r*Sx))){if(o&&(t.fix=(t.fix||0)+e/wx),i){let e=tp(t,n);t.a0??=e,t.fix=Math.max(t.fix||0,Math.abs(rp(e-t.a0))/Cx)}t.fix>=1?this.settle(t):(!r||a<r.q)&&(r={r:t,q:a})}}this.now=r?.r??null}settle(e){let t=this.g;e.known=!0,_p(),e!==xf&&!e.ghost&&this.found++,t.audio.ping(),t.msg(e===xf?`Carrier group found. It is on the chart`:e.ghost?`Nothing there. Site struck off the chart`:`Radar site found. It is on the chart`,6),t.nav.vkey=null,t.nav.dirty()}under(e){return e&&(G(e,xf)<15?xf:_f.find(t=>!t.known&&G(e,t.ghost?t.guess:t)<(t.ghost?80:60)))}photo(e,t){let n=this.under(e);n&&(n===xf?(t.T={id:`ship`,ru:`АВИАНОСЕЦ`,en:`Carrier group`},t.score=Math.max(5,Math.round(96-Math.min(55,Math.max(0,t.blur-1)*7)-Math.min(45,Math.max(0,t.df-.12)*60)-Math.max(0,t.gsd-3.2)*6)),this.ship=Math.max(this.ship||0,t.score)):t.site=!0,n.known||this.settle(n))}},t5=[.2,.22,.24],n5=[.075,.08,.085],r5=[.34,.36,.37],i5=[.75,.74,.68],a5=[.17,.055,.035],o5=[.55,.53,.46],s5=(e,t,n=0)=>{e=e.index?e.toNonIndexed():e;let r=e.attributes.position.count,i=new Float32Array(r*4);for(let e=0;e<r;e++)i.set([...t,n],e*4);for(let t of Object.keys(e.attributes))t!==`position`&&t!==`normal`&&e.deleteAttribute(t);return e.setAttribute(`aC`,new ni(i,4)),e},c5=(e,t,n,r,i,a,o,s=0)=>s5(new gn(e,t,n).rotateY(s).translate(r,i+t/2,a),o),l5=(e,t,n,r)=>{let i=new tt(e.map(([e,t])=>new yt(e,-t)));return s5(new nt(i,{depth:n,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,t,0),r)},u5=(e,t,n,r)=>l5([[0,-e/2],[t*.3,-e*.36],[t/2,-e*.18],[t/2,e*.44],[t*.42,e/2],[-t*.42,e/2],[-t/2,e*.44],[-t/2,-e*.18],[-t*.3,-e*.36]],0,n,r),d5=(e,t,n,r=5)=>s5(new gn(r,r,r).translate(e,t,n),[1,.78,.5],1),f5=(e,t,n)=>{let r=[],i=[],a=(e,t,n,a,o,s)=>{r.push(...e,...n,...t,...t,...n,...a);for(let e of[o,s,o,o,s,s])i.push(.62,.68,.7,-e-.001)};for(let r=0;r<14;r++){let i=r/14,o=(r+1)/14,s=e*.46+n*i*i,c=e*.46+n*o*o,l=t*(.5+1.7*i),u=t*(.5+1.7*o),d=e=>.8*(1-e)**1.6;a([-l,.4,s],[l,.4,s],[-u,.4,c],[u,.4,c],d(i),d(o));for(let r of[-1,1]){let s=-e*.42+n*.55*i,c=-e*.42+n*.55*o,l=n=>r*(t*.2+(n+e*.42)*.24),u=t*(.1+.3*i);a([l(s)-u,.3,s],[l(s)+u,.3,s],[l(c)-u,.3,c],[l(c)+u,.3,c],.5*(1-i)**2,.5*(1-o)**2)}}let o=new di;return o.setAttribute(`position`,new B(r,3)),o.setAttribute(`normal`,new B(r.map((e,t)=>+(t%3==1)),3)),o.setAttribute(`aC`,new B(i,4)),o},p5=(e,t,n)=>l5([[0,-9],[1.6,-2],[8,4],[8,6.5],[2,6],[4.5,9.5],[-4.5,9.5],[-2,6],[-8,6.5],[-8,4],[-1.6,-2]].map(([r,i])=>[e+r*Math.cos(n)-i*Math.sin(n),t+r*Math.sin(n)+i*Math.cos(n)]),21.4,2.4,r5);function m5(){let e=[u5(318,41,17,t5),l5([[-9,-166],[12,-166],[24,-120],[38,-60],[39,60],[30,120],[26,163],[-24,163],[-38,120],[-41,20],[-34,-40],[-20,-80]],17,3.6,n5),c5(11,15,40,32,20,22,t5),c5(8,9,24,32,35,18,r5),c5(2.5,22,2.5,32,44,20,t5),c5(15,1.2,5,32,58,20,r5),c5(7,11,9,32,20,56,t5)],t=(e,t,n,r,i)=>{let a=n-e,o=r-t;return c5(i,.5,Math.hypot(a,o),(e+n)/2,20.7,(t+r)/2,i5,Math.atan2(a,o))};e.push(t(14,158,-28,-34,1.6),t(27,152,-15,-40,1),t(1,160,-35,0,1),t(4,-158,8,-30,1),t(-6,-150,-10,-60,1));for(let[t,n]of[[33,-30],[33,-62],[33,92],[-33,98]])e.push(c5(13,.45,20,t,20.65,n,[.13,.135,.14]));for(let t=0;t<8;t++)e.push(p5(20+t%2*2,-112+t*12,-1.1));for(let t=0;t<5;t++)e.push(p5(23,74+t*15,-1.3));for(let t=0;t<4;t++)e.push(p5(-26,92+t*15,1.1));return e.push(d5(32,67,20,7),d5(-20,23,150),d5(0,23,-160),d5(30,26,150)),[e,f5(318,41,4200)]}function h5(e){let t=e*.105;return[[u5(e,t,8,t5),c5(t*.7,9,e*.22,0,8,-e*.1,t5),c5(t*.5,6,e*.08,0,17,-e*.13,r5),c5(t*.6,8,e*.16,0,8,e*.16,t5),c5(2,20,2,0,17,-e*.05,t5),c5(3,9,6,0,16,e*.02,n5),c5(t*.8,.5,e*.12,0,8,e*.4,n5),c5(3.5,3.5,8,0,8,-e*.3,r5),d5(0,38,-e*.05,4)],f5(e,t,2600)]}function g5(e,t){let n=e*.15,r=[u5(e,n,11,t),c5(n*.9,.6,e*.72,0,11,-e*.04,[.16,.1,.07]),c5(n*.86,18,e*.09,0,11,e*.38,o5),c5(5,9,6,0,29,e*.4,a5),d5(0,33,e*.36,5),d5(0,22,-e*.42,4)];for(let t=0;t<5;t++)r.push(c5(n*.6,2.2,e*.1,0,11.6,-e*.33+t*e*.135,o5));return[r,f5(e,n,1800)]}var _5=class{constructor(e){this.g=e;let t={...e.world.u,uLoc:{value:new I}},n=e=>new Et({transparent:!0,depthWrite:!e,side:e?2:0,uniforms:t,vertexShader:oh+lh+`#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec4 aC; varying vec4 vC; varying vec3 vN,vP; varying float vA; uniform mat3 uE; void main(){ vC=aC; vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz; vA=1.-smoothstep(.03,.45,cover(normalize(uE*(c+vec3(0.,R+uH,0.))),5)); gl_Position=projectionMatrix*viewMatrix*w; 
#include <logdepthbuf_vertex>
 }`,fragmentShader:oh+`#include <common>
#include <logdepthbuf_pars_fragment>
varying vec4 vC; varying vec3 vN,vP; varying float vA; void main(){ 
#include <logdepthbuf_fragment>
 vec3 n=normalize(vN+1e-9),up=normalize(vP+vec3(0.,R+uH,0.)); float mu=dot(up,uSun); vec3 s=vC.rgb*(sunT(.05,mu)*max(dot(n,uSun),0.)*3.6+vec3(.07,.10,.16)*2.*smoothstep(-.1,.3,mu)*(.6+.4*dot(n,up))+moon(n,.1)*1.25+vec3(.004,.006,.009)); if(vC.a>.5) s=vC.rgb*mix(.05,2.4,smoothstep(.02,-.08,mu)); vec3 T; vec3 S=scatter(normalize(vP),length(vP),T); gl_FragColor=vec4(s*T+S,vA*(vC.a<0.?-vC.a:1.)); }`}),r=n(!1),i=n(!0),a=([t,n],a)=>{let o=new z;return[[ee(t),r,6],[n,i,5]].forEach(([e,t,n])=>{let r=new H(e,t);r.material.userData.log=1,r.renderOrder=n,r.frustumCulled=!1,o.add(r)}),o.matrixAutoUpdate=!1,o.visible=!1,e.world.scene.add(o),{o,...a}},o=xf.hdg,s=(e,t)=>({of:[o+e,t],hdg:o,v:13}),c=h5(173),l=h5(136);this.all=[a(m5(),{of:[0,0],hdg:o,v:13}),a(c,s(.4,5)),a(l,s(-.9,6)),a(l,s(1.7,5.5)),a(c,s(-2.2,7)),a(g5(230,t5),s(2.9,3))];let u=[g5(210,a5),g5(170,[.05,.08,.14]),g5(250,[.06,.06,.065]),g5(120,o5)],d=e=>{let t=Math.sin(e*127.1)*43758.5;return t-Math.floor(t)};[[48.45,-124.9],[48.3,-124.2],[48.18,-123.3],[47.75,-125.4],[47.1,-126.6],[46.6,-128.2],[46.4,-131.5],[46.9,-136],[47.3,-141],[48,-147],[48.4,-153],[49.2,-160],[50.1,-167],[51.2,-174],[51.9,179],[52.6,170],[52.9,163]].forEach(([e,t],n)=>this.all.push(a(u[n%4],{lat:e+(n>4?d(n)-.5:0)*.7,lon:t+(n>4?d(n+40)-.5:0)*1.2,hdg:n%2?-1.35:1.75,v:8})))}update(){let e=this.g,t=e.f,n=e.world,r=n.mode===`high`&&!n.home&&!n.below,i=n.u.uH.value,a=this.m??=new ii;{let e=this.from??={...xf},n=np(e,e.hdg,.013*t.time);xf.lat=n.lat,xf.lon=n.lon,xf.hdg=n.hdg}for(let e of this.all){let o=e.of?np(xf,e.of[0],e.of[1]):e;if(e.o.visible=r&&G(t,o)<600,!e.o.visible)continue;let s=e.of?o:np(o,e.hdg,e.v*t.time/1e3),c=ep(s.lat,s.lon),l=e=>op(e,n.B),u=Math.sin(e.hdg),d=Math.cos(e.hdg),f=c.e.map((e,t)=>e*u-c.s[t]*d),p=c.e.map((e,t)=>e*d+c.s[t]*u);a.makeBasis(l(p),l(c.u),l(f).negate()).scale(this.k??=new I(.001,.001,.001)).setPosition(sp(n.B,i,s.lat,s.lon)),e.o.matrix.copy(a),e.o.matrixWorldNeedsUpdate=!0}}},v5=3.2,y5={fuel:8,ker:22},b5=class{constructor(e){this.g=e,this.on=!1,this.k=0,this.u={uT:{value:0},uK:{value:0},uL:{value:new V},uW:{value:1},uS:{value:0}};let t=new Et({transparent:!0,depthWrite:!1,side:2,uniforms:this.u,vertexShader:`#include <common>
#include <logdepthbuf_pars_vertex>
attribute float aS; varying vec2 v; varying float vS; uniform float uW,uT; void main(){ v=vec2(position.x*2.,position.z); vS=aS; float d=position.z*position.z*330.; vec3 p=vec3(aS*(7.6+d*.012)+.25*sin(d*.11-uT*21.+aS)*min(1.,d/40.),-.35-d*.010,17.+d); vec4 a=modelViewMatrix*vec4(p,1.),b=modelViewMatrix*vec4(p+vec3(0.,0.,1.),1.); vec2 t=normalize(b.xy/-b.z-a.xy/-a.z+1e-9); a.xy+=vec2(-t.y,t.x)*position.x*(.35+d*.055)*2.*uW; gl_Position=projectionMatrix*a;
#include <logdepthbuf_vertex>
 }`,fragmentShader:`#include <common>
#include <logdepthbuf_pars_fragment>
varying vec2 v; varying float vS; uniform float uT,uK,uS; uniform vec3 uL; float h(vec2 p){ p=fract(p*vec2(.1031,.1130)); p+=dot(p,p.yx+33.3); return fract((p.x+p.y)*p.x); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){
#include <logdepthbuf_fragment>
 float d=v.y*v.y*330.; vec2 q=vec2(v.x*1.6+vS*9.,d*.16-uT*30.); float w=.6*n(q)+.4*n(q*2.7+5.); float e=1.-v.x*v.x; float a=e*e*smoothstep(.9*v.y,.9*v.y+.5,w+.35*(1.-v.y))*(1.-smoothstep(.55,1.,v.y))*smoothstep(0.,2.,d)*step(v.y,uS); gl_FragColor=vec4(uL*(1.15+.8*w),a*uK*.8); }`});t.userData.log=1;let n=[],r=[],i=[];for(let e of[-1,1])for(let t=0;t<=90;t++)for(let i of[-.5,.5])n.push(i,0,t/90),r.push(e);for(let e=0;e<2;e++)for(let t=0;t<90;t++){let n=(e*91+t)*2;i.push(n,n+1,n+2,n+1,n+3,n+2)}let a=new di;a.setAttribute(`position`,new B(n,3)),a.setAttribute(`aS`,new B(r,1)),a.setIndex(i),this.mesh=new H(a,t),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=4,this.mesh.layers.enable(4),e.plane.group.add(this.mesh)}get swap(){let e=this.g;return e.phase===`cruise`&&e.f.mode===0&&!e.secret.opened}get spare(){let e=this.g.f;return e.bor>.5||(this.swap?e.fuel>46||e.ker>61:e.fuel>y5.fuel+1||e.ker>y5.ker+1)}toggle(){let e=this.g,t=e.f;if(this.on)return this.on=!1,e.audio.clunk();let n=t.ground?`Not now`:e.tank.state===`contact`?`Not while the hose is connected`:t.M>3?`Too fast to dump fuel. Below Mach 3`:this.spare?null:`Nothing to spare`;if(n)return e.msg(n,4),e.audio.deny();this.on=!0,this.was=this.swap,e.audio.clunk(),e.audio.play(`chill`,{g:.35}),e.msg(`Dumping fuel. <kbd>L</kbd> stop &nbsp; <kbd>V</kbd> watch`,6)}update(e,t){let n=this.g,r=n.f,i=this.u;if(this.on){let t=this.was,i=(t,n)=>{r[t]>n&&(r[t]=Math.max(n,r[t]-v5*e))};i(`bor`,0),i(`fuel`,t?45:y5.fuel),i(`ker`,t?60:y5.ker);let a=r.bor<=0&&r.fuel<=(t?45:y5.fuel)&&r.ker<=(t?60:y5.ker);(a||r.ground||r.M>3||n.dead)&&(this.on=!1,n.audio.clunk(),a&&t?(n.tank.fed=!1,n.tank.done&&!n.tank.on&&(n.tank.done=!1),n.msg(`Tanks empty. Choose the other fuel <kbd>U</kbd>`,8)):a&&n.msg(`Light enough to land`,5))}this.k+=(+!!this.on-this.k)*Math.min(1,e*(this.on?3:1.6)),this.mesh.visible=this.k>.01,i.uT.value=(i.uT.value+e)%1e3,i.uK.value=this.k,i.uS.value=this.on?Math.min(1,i.uS.value+e*.8):this.k<.02?0:i.uS.value,i.uL.value.copy(t)}},x5=[`KeyR`,`KeyS`,`KeyA`,`KeyD`,`KeyB`,`KeyQ`,`KeyE`],S5={brake:`KeyB`,gear:`KeyG`,ap:`KeyH`,cycle:`KeyE`,packet:`KeyO`,cam:`KeyC`,chute:`KeyT`,time:`Period`,shoot:`Space`},C5=[`KeyV`,`KeyX`,`KeyP`,`KeyK`,`Slash`,`Comma`,`Period`,`Digit1`,`Digit2`,`Digit3`,`Digit4`,`Enter`,`Escape`,`Space`,`ShiftLeft`,`ShiftRight`],w5=class{constructor(e,t){this.g=e,this.api=t,this.on=!1,this.wait=0,this.b=document.querySelector(`#watch`),this.b.onclick=e=>{e.currentTarget.blur(),this.on?this.stop():this.start()}}start(){this.on=!0,this.wait=1,this.last=null,this.plan=null,this.near=1e9,this.g.msg(`Watch. Any flying key gives you back control`,6)}stop(e=!0){this.on&&(this.on=this.g.cold.auto=!1,this.free(),this.g.warp=1,e&&this.g.msg(`You have control`,4))}free(){for(let e of x5)this.g.K[e]=0}taken(e){this.on&&!C5.includes(e)&&this.stop()}label(){let e=this.g,t=e.guide&&!e.dead&&!e.seq&&!e.brief?.on&&!e.secret.lost&&!e.land.going&&[`walk`,`cockpit`,`takeoff`,`climb`,`cruise`,`egress`,`land`].includes(e.phase);(e.dead||e.secret.lost||!e.guide||[`unboard`,`out`,`end`].includes(e.phase))&&this.stop(!1);let n=t?this.on?`Take over`:`Stuck? Watch the mission`:``;n!==this.s&&(this.s=n,this.b.textContent=n,this.b.style.display=n?`block`:`none`)}tap(e,t=1.6){this.g.press(e),this.wait=t}update(e){if(this.label(),!this.on||this.g.paused)return;let t=this.g,n=t.f,r=t.K,i=t.phase;if(this.wait-=e,this.free(),t.seq||t.brief?.on||t.land.going)return;if(i===`walk`){this.wait<0&&(t.secret.sat?this.tap(`Enter`,3):(this.wait=9,t.board()));return}if(i===`cockpit`){t.cold.auto=!0,this.cold=!0;return}if(this.cold&&(this.cold=!1,this.wait=1),t.secret.page){t.secret.page.s===`read`&&t.secret.page.t>9&&this.wait<0&&this.tap(`KeyO`);return}if(i===`takeoff`)return this.takeoff(r,n);if(i===`land`)return this.landing(e,r,n);if(t.sam.on)return this.dodge(r,n);if(this.jink&&(this.jink=!1,n.ap=!0),n.light&&i===`cruise`&&n.mode===2&&n.boost!==1&&!n.film&&n.cool>14&&!t.tank.on&&!t.pip&&this.wait<0)return this.tap(`KeyY`,3);if(n.out&&n.lights&&this.wait<0)return this.tap(`KeyE`,4);let a=this.api.next();a===`cam`&&this.far()>0&&(a=null);let o=G(n,W),s=Object.keys(t.recon.best).length>=5||!t.recon.left;this.near=Math.min(this.near??1e9,o);let c=this.near<300&&o>this.near+75;if(!(i===`climb`&&n.alt<60)){if(t.tank.on&&[`astern`,`pre`].includes(t.tank.state)&&!n.ap)this.wait<-3&&this.tap(`KeyH`);else{if(this.plan)return this.draw();if(i===`cruise`&&t.pip)return this.film(r,s||c);if(i===`cruise`&&(s||c))this.wait<0&&this.tap(`KeyJ`,3);else if(a!==this.last)this.last=a,this.wait=Math.max(this.wait,a===`time`?.5:1.8);else if(!(this.wait>0)){if(a===`chart`)this.plan=this.quiet(),this.tap(`KeyM`,2.5);else{if(a&&S5[a])return this.tap(S5[a],a===`time`?.5:1.8);t.warp<this.api.max()&&n.ap&&!t.fx.ign&&this.tap(`Period`,.5)}}}}}takeoff(e,t){t.thr<.98?e.KeyR=1:t.brake&&this.wait<0&&this.tap(`KeyB`);let n=rp(t.hdg)+(t.x||0)*.002;t.v>8&&Math.abs(n)>.004&&(e[n>0?`KeyA`:`KeyD`]=1),t.v*3.6>332&&(t.ground||t.gam<.12)&&t.pitch<.2&&(e.KeyS=1)}quiet(){let e=this.g,t=e.f,n={on:!1,level:0},r=e.nav.over,i=null;for(let e=-175;e<=0;e+=12)for(let a of[66,72,78])for(let o=W.lon-34;o<=W.lon+27;o+=10){let s=[{lat:a,lon:e},{lat:58,lon:o},{...r}],c=m2(t,s,n),l=c.pts.at(-1),u=c.rad*4+c.km+(c.known?4e3:0)+(G({lat:l[0],lon:l[1]},W)>40?1e5:0);(!i||u<i.s)&&(i={s:u,R:s})}return{R:i.R,n:0}}draw(){let e=this.g,t=e.nav,n=this.plan;this.wait>0||(n.n===0&&(t.route=t.route.slice(0,t.idx)),n.n<n.R.length?(t.route.push(n.R[n.n++]),t.dirty(),e.audio.click(),this.wait=1.1):n.n++===n.R.length?this.wait=2.5:(this.plan=null,this.api.board(`fly`),this.last=null,this.wait=1.5))}get slant(){return this.g.recon.long?60:this.g.f.alt>5e4?37:50}far(){let e=this.g.f;return Math.min(...mf.map(t=>G(e,t)))-e.alt/1e3*Math.tan(this.slant/57.3)-e.v*.009*(this.g.recon.long?2:1)}rush(){let e=this.g;if(!this.on||e.phase!==`cruise`||e.pip||e.nav.cityIdx()<0)return 0;let t=this.far()/(e.f.v/1e3)/2.5;return t>1?[60,32,16,8,4,2,1].find(e=>e<=t):0}film(e,t){let n=this.g,r=n.recon;if(r.blind&&!t){!n.f.lean&&this.wait<0&&this.tap(`KeyY`,9);return}if(t){this.wait<0&&this.tap(`KeyC`,1.5);return}let i=this.api.cam().need;i===`vq`?e.KeyQ=1:i===`ve`?e.KeyE=1:this.wait>0||(i===`zin`?(r.zoom(-.12),this.wait=.3):i===`shoot`?r.off<this.slant&&r.defocus<.12&&this.tap(`Space`,.9):/^t\d$/.test(i||``)&&this.tap(`Digit`+(+i[1]+1),.8))}dodge(e,t){let n=this.g.sam.t;if(this.jink=!0,this.g.stores.kind===`decoy`&&n>3&&this.wait<0)return this.tap(`KeyY`,3);if(this.g.stores.kind===`gas`&&t.gas>0&&!t.jets&&n>1&&n<16&&this.wait<0)return this.tap(`KeyY`,2);this.g.sam.fooled||(n<2||n>16?t.ap=n>16:(t.ap=!1,e.KeyA=+(this.g.sam.roll0>0||!this.g.sam.jet),e.KeyD=+!e.KeyA))}landing(e,t,n){let r=this.g.land,i=r.dist(),a=n.x-this.api.runway.x;if(n.ground){let e=rp(n.hdg)+a*.004;Math.abs(e)>.003&&(t[e>0?`KeyA`:`KeyD`]=1),r.need===`chute`?this.wait<0&&this.tap(`KeyT`):n.v<62&&(t.KeyB=1)}else if(n.gear<.5&&i<9300)this.wait<0&&this.tap(`KeyG`,3);else{if(i>9800&&this.g.dump.spare&&!this.g.dump.on&&this.wait<0)return this.tap(`KeyL`,4);r.h>36?!n.ap&&this.wait<0&&this.tap(`KeyH`,2):n.gamCmd+=(-.012-Math.max(0,r.h)*.0011-n.gamCmd)*Math.min(1,e*2.2)}}},T5=(e,t,n)=>e+(t-e)*n,E5=(e,t,n)=>Math.max(t,Math.min(n,e)),e7=(e,t,n)=>(n=E5((n-e)/(t-e),0,1))*n*(3-2*n);function t7({M:e,sheet:t,mesh:n,seat:r,lt:i}){let a=new z,{ti:o,dark:s,glass:c,plain:l,hole:u}=e,d=-6.2,f=13.4,p=3.4,m=.62,h=.24,g=.74,_=[[d,.02],[-3.4,.4],[-.6,.96],[1.6,1.12],[5.6,1.12],[9.4,.66],[f,.02]],v=e=>i(_,e)[0],y=e=>.5*e7(d,1.2,e)*(1-e7(5.2,f,e)),b=(e,t)=>{let n=E5((1-Math.min(1,Math.abs(e)/v(t)))/.86,0,1),i=r(e,t)-.03;return T5(i,Math.max(i,r(0,t))+y(t),n*n*(3-2*n))},x=(e,t,n=0)=>[e,b(e,t)+n,t],S=e=>{let t=e.geometry.attributes.position,n=e.geometry.attributes.uv;for(let e=0;e<t.count;e++)n.setXY(e,(t.getZ(e)-d)/19.6,t.getX(e)/2.3+.5);return e},C=(e,n,r,i,o,c)=>S(t((t,a)=>x(T5(e(T5(r,i,a)),n(T5(r,i,a)),t),T5(r,i,a)),o,c,s,a)),w=e=>v(e),T=e=>-v(e),E=e=>()=>e;C(T,w,d,-2.4,72,30),C(T,w,-2.4,2.78,72,60),C(T,w,4.02,8.7,72,50),C(T,w,8.7,f,72,36),C(E(-.24),E(h),2.78,4.02,24,16),C(E(g),w,2.78,4.02,14,16),C(T,E(-.74),2.78,4.02,14,16);let D=[],O=e=>new I(...e),k=c.clone();k.transparent=!0,k.opacity=.72,k.side=2;for(let e of[-1,1]){let r=(t,n)=>O(x(e*T5(h,g,t),p+(2*n-1)*m)),i=r(0,0),o=r(1,0),d=r(0,1),f=o.clone().sub(i).cross(d.clone().sub(i)).normalize();f.y<0&&f.negate();let _=e=>T5(.15,.045,e),v=(e,t,n=0)=>i.clone().lerp(o,e).lerp(d.clone().lerp(r(1,1),e),t).addScaledVector(f,n-_(t)).toArray(),y=(n,...r)=>t(e>0?(e,t)=>n(e,t):(e,t)=>n(1-e,t),...r),b=(e,n)=>{let i=t((t,i)=>{let a=[T5(e[0],n[0],t),T5(e[1],n[1],t)];return r(...a).addScaledVector(f,-.003).lerp(O(v(...a,-.03)),i).toArray()},10,1,u,a);return i.material=u,i},S=[[0,0],[1,0],[1,1],[0,1]];S.forEach((e,t)=>{b(e,S[(t+1)%4]),b(S[(t+1)%4],e)}),y((e,t)=>v(e,t,-.03),2,2,u,a),y((e,t)=>v(.02+.96*e,.015+.97*t),2,2,k,a).castShadow=!1;let C=(e,t,n,r)=>y((i,a)=>v(T5(e,t,i),T5(n,r,a),.005),1,1,l,a);C(0,.055,0,1),C(.945,1,0,1),C(0,1,0,.022),C(0,1,.978,1);let w=new z;w.position.copy(O(v(.5,.52,-.02))),w.quaternion.setFromUnitVectors(new I(0,0,1),f),a.add(w);for(let[e,t,r]of[[.232,.262,l],[.12,.13,s],[0,.23,c]])n(new mn(e,t,72),r,w);let T=(n,r)=>{let i=.016,o=Math.hypot((r[0]-n[0])*.5,(r[1]-n[1])*2*m),s=(r[1]-n[1])*2*m/o*i,c=-(r[0]-n[0])*.5/o*i;for(let i of[1,-1])t((t,a)=>x(e*T5(T5(h,g,n[0]),T5(h,g,r[0]),a)+s*(t-.5)*2*i,p+(2*T5(n[1],r[1],a)-1)*m+c*(t-.5)*2*i,.004),1,12,l,a)};S.forEach((e,t)=>T(e,S[(t+1)%4]));for(let t=0;t<3;t++)for(let n=0;n<5;n++)y((r,i)=>x(e*(.29+n*.09+r*.066),2.65-t*.07+i*.018,.003),3,1,u,a);let E=new z;a.add(E),y((e,t)=>r(.012+.976*e,.006+.988*t).addScaledVector(f,-.008).toArray(),10,8,l,E);for(let e of[.1,.9])y((t,n)=>r(.06+.88*t,e+.012*n).addScaledVector(f,-.005).toArray(),6,1,u,E);D.push([e,E,f])}for(let e of[-2.4,8.7,.9,6.1])t((t,n)=>x((2*t-1)*v(e),e+n*.035,.003),72,1,u,a);for(let e=0;e<9;e++)for(let n of[-1,1])t((t,r)=>{let i=8.3-e*.19+r*.05,a=T5(.3,.62,n>0?t:1-t);return x(n*v(i)*a,i,.003)},6,1,u,a);for(let e of[1.9,5]){let t=n(new nr(.075,36),c,a);t.position.set(0,b(0,e)+.004,e),t.rotation.x=-Math.PI/2-Math.atan2(b(0,e+.1)-b(0,e-.1),.2)}let A=(e,t)=>{let n=0;for(let r=0;r<=4;r++)for(let i=0;i<=6;i++){let a=e*T5(h,g,r/4),o=p+(i/3-1)*m;n=Math.min(n,b(a,o+t)-b(a,o))}return n};return a.userData.open=(e,t=1)=>{let n=e7(0,.22,e),r=e7(.2,1,e);for(let[e,i,a]of D){let o=e===t;i.position.set(0,0,0).addScaledVector(a,o?-.022*n:0),o&&(i.position.z+=1.27*r,i.position.y+=A(e,1.27*r)-.025*Math.min(1,r*5)),i.visible=!o||r<.995}},a.userData.open(0),a}var n7=-21.2,r7=15,i7={value:0},a7=.12,o7=(e,t,n)=>{let r=e.geometry.attributes.position,i=new Float32Array(r.count*2);for(let e=0;e<r.count;e++)i[e*2]=t(r,e),i[e*2+1]=n(r,e);return e.geometry.setAttribute(`til`,new ni(i,2)),e},s7=(e,t,n)=>o7(e,(e,n)=>e.getX(n)+t/2,(e,t)=>e.getZ(t)+n/2);function c7(e){let t=e.clone();return t.userData.keep=[`til`],t.onBeforeCompile=e=>{e.uniforms.uWear=i7,e.vertexShader=`attribute vec2 til; varying vec2 vTil; varying vec3 vPl;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPl=position; vTil=til;`),e.fragmentShader=`varying vec3 vPl; varying vec2 vTil; uniform float uWear; float pH(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float pN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(pH(i),pH(i+vec3(1,0,0)),f.x),mix(pH(i+vec3(0,1,0)),pH(i+vec3(1,1,0)),f.x),f.y),mix(mix(pH(i+vec3(0,0,1)),pH(i+vec3(1,0,1)),f.x),mix(pH(i+vec3(0,1,1)),pH(i+vec3(1,1,1)),f.x),f.y),f.z); }
`+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
        vec2 tq=vTil/${a7.toFixed(3)}; tq.x+=.5*mod(floor(tq.y),2.); vec2 ti=floor(tq),tf=fract(tq),te=min(tf,1.-tf); float tw=length(fwidth(tq))*.7+1e-4, seen=1.-smoothstep(.35,1.1,tw), z0=vPl.z-vTil.y;
        vec3 id=vec3(ti,floor(z0*7.)+step(0.,vPl.x)*61.+step(0.,vPl.y)*137.); float r1=pH(id+3.7),r2=pH(id.zxy+11.3); vec3 mid=vec3(ti.x*${a7.toFixed(3)}+id.z,0.,z0+(ti.y+.5)*${a7.toFixed(3)}), pq=vPl*vec3(1.,1.,.6)+40.;
        // life: how much of the ten minutes this tile lasts, and how ragged it breaks
        float pm=smoothstep(.25,.75,pN(mid*vec3(1.5,1.,.9)+40.)); float life=max(.03,.06+.38*clamp((mid.z-(${n7.toFixed(1)}))/${r7.toFixed(1)},0.,1.)+.30*pm+.22*r1-.12*step(ti.y,.5)); float crack=pN(pq*16.)-.5, spot=life+.035*crack*step(.45,r2);
        float bare=smoothstep(spot-.003,spot+.003,uWear), cooked=smoothstep(life-.34,life-.02,uWear), old=smoothstep(life+.01,life+.12,uWear);
        float gap=(1.-smoothstep(.018-min(tw,.015),.018+tw*.8,min(te.x,te.y)))*seen, dark=step(ti.y,.5);
        vec3 tile=mix(vec3(.80,.80,.78),vec3(.62,.61,.56),r1*r1)*(.92+.11*r2); tile*=mix(1.,.72,step(.94,r2)); tile=mix(tile,vec3(.030,.031,.034)*(.8+.6*r1),dark);
        tile*=.96+.06*pN(pq*70.); float soot=smoothstep(.45,.0,min(te.x,te.y))*.35+.55*pN(vec3(pq.x*9.,pq.y*9.,pq.z*2.5))+.25*r2; tile=mix(tile,mix(vec3(.36,.24,.14),vec3(.085,.07,.06),cooked*soot),cooked*soot*.95*(1.-dark*.6));
        tile=mix(tile,vec3(.035,.032,.030),gap*.72); vec3 cement=vec3(.20,.055,.030)*(.55+.7*pN(pq*45.)); diffuseColor.rgb=mix(tile,mix(cement,diffuseColor.rgb,old*(.75+.25*pN(pq*11.))),bare);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(.72+.14*r2,.42,dark),mix(.95,roughnessFactor,old),bare);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor*=bare*old;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        { float up=smoothstep(.0,.06,min(te.x,te.y))*(1.-bare)*.0022*seen; vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1x=cross(py,normal),r2x=cross(normal,px); float de=dot(px,r1x); vec3 gr=sign(de)*(clamp(dFdx(up),-.004,.004)*r1x+clamp(dFdy(up),-.004,.004)*r2x); normal=normalize(abs(de)*normal-gr); normal=normalize(normal+(vec3(r1,r2,pH(id+29.))-.5)*.035*(1.-bare)*seen); }`)},t.customProgramCacheKey=()=>`whitetiles`,t}var l7=(()=>{let e=0;for(;me.colX(0,e)!==void 0;)e++;return e})(),u7=new Map,d7=(e,t)=>{let n=e*2+(t===ce),r=u7.get(n);if(!r){let i=me.rows[e],a=Array.from({length:l7},(e,t)=>me.colX(i,t));u7.set(n,r=[a,a.map(e=>t===ce?Math.min(oe(e,i),ce(e,i)):oe(e,i))])}return r},f7=(e,t,n)=>{let r=me.rows,i=0;for(;i<r.length-2&&r[i+1]<n;)i++;let a=Math.max(0,Math.min(1,(n-r[i])/(r[i+1]-r[i]))),[o,s]=d7(i,e),[c,l]=d7(i+1,e),u=(e,t)=>e+(t-e)*a;t=Math.abs(t);let d=0;for(;d<l7-2&&u(o[d+1],c[d+1])<t;)d++;let f=u(o[d],c[d]),p=u(o[d+1],c[d+1]),m=Math.max(0,Math.min(1,(t-f)/Math.max(1e-6,p-f)));return u(s[d],l[d])*(1-m)+u(s[d+1],l[d+1])*m},p7=(e,t,n)=>{let r=Math.max(3,Math.ceil(t/n)),i=[...e,...e.map(e=>1-e)];for(let t=1;t<r;t++){let n=t/r;n>e.at(-1)+.4/r&&n<1-e.at(-1)-.4/r&&i.push(n)}return i.sort((e,t)=>e-t)};function m7({M:e,sheet:t}){let n=new z,r=new z,i=new z,a=(e,t,n)=>e+(t-e)*n,o=e.paint,s=e.ti,c=new z,l=new z,u=new z,d=new z,f=new Map([c,r,i,l,u,d].map(e=>[e,[]])),p=[];r.add(i),u.add(d),c.add(r),l.add(u),n.add(c,l);let m=(e,n,s,m,h,g=.035,_=!1,v=o)=>{let y=(e,t)=>e.call?e(t):e*se(t),b=(m+h)/2,x=h<-15.35?_?d:i:h<-10.95?_?u:r:_?l:c,S=f.get(x),C=_?ce:oe,w=_?-1:1,T=(t,r)=>{let i=a(m,h,r),o=e*a(y(n,i),y(s,i),t);return[o,f7(C,o,i),i]},E=p7([0,.012,.05],y(s,b)-y(n,b),.045),D=p7([0,.008,.03],h-m,.07),O=(e,t)=>Math.min(1,Math.min(e,1-e)/.012,Math.min(t,1-t)/.008),k=(e,t)=>{let n=Math.min(e.length-2,Math.floor(t*(e.length-1)+1e-6));return a(e[n],e[n+1],t*(e.length-1)-n)},A=e*w<0,j=E.length-1,ee=t((e,t)=>{let n=k(E,A?1-e:e),r=k(D,t),i=T(n,r);return[i[0],i[1]+w*(g*O(n,r)-.004),i[2]]},j,D.length-1,v,x);ee.userData.under=_,v===o&&o7(ee,(e,t)=>{let n=t-t%(j+1),r=A?j:0,i=A?-1:1,a=0;for(let o=n+r;o!==t;o+=i)a+=Math.hypot(e.getX(o+i)-e.getX(o),e.getY(o+i)-e.getY(o));return a},(e,t)=>e.getZ(t)-m),!_&&e>0&&p.push(...[b].map(e=>{let t=(y(n,e)+y(s,e))/2;return{home:x,p:new I(t,f7(C,t,e)+g,e)}}));let M=Math.max(2,Math.round((h-m)/.42));for(let e of[.06,.94])for(let t=0;t<=M;t++){let n=T(e,a(.04,.96,t/M));S.push([n[0],n[1]+w*g,n[2]])}};for(let e of[-1,1]){for(let[t,n]of[[-21.2,-19.3],[-19.26,-17.3],[-17.26,-15.45]])m(e,.1,.9,t,n,.03);for(let[t,n]of[[-15.33,-14],[-13.96,-12.58]])m(e,.8,.985,t,n,.03);for(let[t,n]of[[-11.3,-9.7],[-9.66,-8],[-7.96,-6.3]])m(e,()=>.57,.56,t,n);for(let[t,n]of[[-11.3,-9.36],[-9.32,-7.3]])m(e,.575,.95,t,n);for(let[t,n]of[[-20.8,-18.6],[-18.56,-16.3]])m(e,.08,e=>b(e)-.02,t,n,.03,!0)}for(let[e,t]of f){if(!t.length)continue;let n=new Ce(.021,.024,.016,6),r=new ot(n,s,t.length),i=new ii;t.forEach((e,t)=>r.setMatrixAt(t,i.makeTranslation(...e))),r.castShadow=!1,e.add(r)}for(let[e,n]of[[v+.09,.15]])t((t,r)=>{let i=(t*2-1)*.93*se(e),a=[[-n/2,0],[-n/2+.02,.05],[n/2-.03,.05],[n/2,0]][Math.round(r*3)];return[i,oe(i,e+a[0])+a[1],e+a[0]]},24,3,s,r);let h=Array.from({length:90},()=>({t:9,p:new I,r:new I,s:0,v:0,lift:0})),g=new ot(new gn(1,.24,1),new ar({color:`#c9c5b8`,roughness:.85}),90),_=new hn;g.frustumCulled=!1,g.castShadow=!1,g.visible=!1,n.add(g);let y=0,x=0;return n.userData.wear=(e,t,n)=>{r.position.z=u.position.z=-(n.slide||0);let a=n.uCfg.value.y,[o,s]=ae(0,0,a);for(let e of[i,d])e.position.set(0,o,s),e.rotation.x=-le*a;let c=i7.value=1-t.paint/100;if(e&&t.burn>.05&&c<1)for(y=Math.min(12,y+e*16*Math.min(3,t.burn));y>=1;){y--;let e=(c-.06-.52*Math.random())/.38;if(e<0||e>1)continue;let t=h[x=(x+1)%90],n=Math.min(-6.4,n7+r7*e),r=(Math.random()<.5?-1:1)*se(n)*(n>-15.4&&n<-11.3?.82+.14*Math.random():.14+.76*Math.random());t.t=0,t.p.set(r,oe(r,n)+.045,n),t.r.set(0,0,0),t.s=Math.random()<.35?a7*.92:.03+.07*Math.random(),t.s<.11&&(t.r.y=Math.random()*6),t.v=0,t.lift=.6+1.6*Math.random()}let l=!1;h.forEach((t,n)=>{t.t<1.1&&(t.t+=e,l=!0,t.t>.28?(t.v+=95*e,t.p.z+=t.v*e,t.p.y+=t.lift*e,t.r.x+=e*17,t.r.z+=e*9):t.r.x=-t.t*2.2),_.position.copy(t.p),_.rotation.set(t.r.x,t.r.y,t.r.z),_.scale.setScalar(t.t<1.1?t.s:0),_.updateMatrix(),g.setMatrixAt(n,_.matrix)}),g.visible=l,g.instanceMatrix.needsUpdate=!0},n.userData.lift=c,n.userData.eyes=p,n.visible=!1,n}var h7=(e,t,n)=>e+(t-e)*n,g7=(e,t,n)=>Math.max(t,Math.min(n,e)),_7=(e,t)=>{for(let n=1;n<e.length;n++)if(t<=e[n][0]){let r=e[n-1],i=e[n],a=g7((t-r[0])/(i[0]-r[0]),0,1);return r.slice(1).map((e,t)=>h7(e,i[t+1],a))}return e.at(-1).slice(1)},v7=240,y7=class{constructor(e,t){this.g=e,this.kind=s(t)}pick(e){if(c[e]){this.kind=e;try{localStorage.setItem(`fit`,e)}catch{}this.g.stores?.set(e)}}},b7=(e,t)=>oe(e,Math.min(t,16))-.03,x7=class{constructor(e,t){this.g=e,this.kind=`none`,this.live=0;let n=e.plane.body;this.M={},this.build(),this.decoy=this.drone(),this.lens=this.telescope(),this.radar=this.canoe(),this.gas=this.bottles(),this.M.paint=c7(this.M.dark),this.low=m7({M:this.M,sheet:this.sheet.bind(this)}),this.under=n,n.add(this.decoy,this.lens,this.radar,this.gas,this.low),e.plane.mats.push(...Object.values(this.M)),this.free=new z,this.free.visible=!1;let r=new mt(new vt({map:e.fx.dot.material.map,blending:2,depthWrite:!1,transparent:!0,fog:!1}));this.glow=r,this.free.add(r),this.fire=this.plumes(),this.free.add(this.fire),e.near.add(this.free),this.free.traverse(e=>e.layers.enable(4)),this.rel=new I,this.vr=new I,this.set(s(t))}build(){let e=(e,t)=>g(2048,512,(n,r,i)=>{let a=7,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;n.fillStyle=e,n.fillRect(0,0,r,i);for(let e=0;e<14;e++)for(let t=0;t<4;t++){let a=e*r/14,s=t*i/4;n.fillStyle=`rgba(${o()<.5?`0,0,0`:`255,240,215`},${.03+o()*.1})`,n.fillRect(a,s,r/14,i/4)}for(let e=0;e<900;e++)n.fillStyle=`rgba(${o()<.5?`20,18,16`:`230,225,215`},${o()*.07})`,n.fillRect(o()*r,o()*i,30+o()*260,1+o());for(let e=0;e<=14;e++){let a=e*r/14;if(t)for(let[e,t]of[[22,`120,84,40`],[13,`96,52,84`],[6,`48,64,120`]]){let r=n.createLinearGradient(a-e,0,a+e,0);r.addColorStop(0,`rgba(${t},0)`),r.addColorStop(.5,`rgba(${t},.42)`),r.addColorStop(1,`rgba(${t},0)`),n.fillStyle=r,n.fillRect(a-e,0,e*2,i)}n.fillStyle=`rgba(8,8,9,.75)`,n.fillRect(a-1,0,2,i);for(let e=5;e<i;e+=11)for(let t of[-7,7])n.fillStyle=`rgba(12,12,14,.6)`,n.beginPath(),n.arc(a+t,e,1.9,0,7),n.fill(),n.fillStyle=`rgba(255,250,235,.35)`,n.fillRect(a+t-1,e-1.6,1.4,1)}for(let e=1;e<4;e++){let t=e*i/4;n.fillStyle=`rgba(8,8,9,.65)`,n.fillRect(0,t-1,r,2);for(let e=5;e<r;e+=11)n.fillStyle=`rgba(12,12,14,.55)`,n.beginPath(),n.arc(e,t+6,1.7,0,7),n.fill()}}),t=()=>g(1024,512,(e,t,n)=>{e.fillStyle=`#8f9180`,e.fillRect(0,0,t,n);for(let r=0;r<12;r++){e.fillStyle=r%2?`rgba(0,0,0,.07)`:`rgba(255,255,240,.06)`,e.fillRect(0,r*n/12,t,n/12);for(let i=0;i<40;i++)e.save(),e.translate((i+.5)*t/40,(r+.5)*n/12),e.rotate((i+r)%2?.42:-.42),e.fillStyle=`#14120f`,e.fillRect(-2.5,-13,5,26),e.fillStyle=`rgba(190,120,64,.8)`,e.fillRect(2.5,-13,1.6,26),e.restore()}e.strokeStyle=`rgba(20,18,14,.7)`,e.lineWidth=3;for(let r=0;r<=4;r++)e.beginPath(),e.moveTo(r*t/4,0),e.lineTo(r*t/4,n),e.stroke()}),n={side:2};this.M={ti:w(`#ffffff`,.38,.62,{...n,map:e(`#aaa496`,!0)}),dark:w(`#ffffff`,.44,.66,{...n,map:e(`#6b6862`,!0)}),copper:w(`#a8703e`,.34,.95,n),hole:w(`#050506`,.95,.1,n),skin:w(`#ffffff`,.6,.4,{...n,map:e(`#7d8680`,!1)}),dome:w(`#8d8f7c`,.82,.02,n),valve:w(`#3a2a2a`,.12,.1,{...n,emissive:`#ff6a24`,emissiveIntensity:0}),slots:w(`#ffffff`,.62,.15,{...n,map:t()}),plain:w(`#4a4844`,.42,.7,n),glass:w(`#0b0a10`,.06,.75,n)}}sheet(e,t,n,r,i){let a=[],o=[],s=[];for(let r=0;r<=n;r++)for(let i=0;i<=t;i++)if(a.push(...e(i/t,r/n)),o.push(r/n,i/t),i<t&&r<n){let e=r*(t+1)+i;s.push(e,e+t+1,e+1,e+1,e+t+1,e+t+2)}let c=new di;c.setAttribute(`position`,new B(a,3)),c.setAttribute(`uv`,new B(o,2)),c.setIndex(s),c.computeVertexNormals();let l=new H(c,r);return l.castShadow=l.receiveShadow=!0,i.add(l),l}drone(){let e=new z,{ti:t,dark:n,copper:r,hole:i,glass:a}=this.M,o=this.sheet.bind(this),s=(t,n,r=e)=>{let i=new H(t,n);return i.castShadow=i.receiveShadow=!0,r.add(i),i},c=(e,t,n,r,i=0)=>{let[a]=_7(t,n),o=e*(1+.012*(n-3)),s=Math.cos(r),c=Math.sin(r);return[o+(a+i)*s,b7(o,n)+.12+(a+i)*c*(c>0?1:.24),n]},l=Math.PI*2,u=(t,n,r,i,a,s,u=0,d=0)=>o((e,a)=>{let o=e*l;return c(t,n,h7(r+d*(1-Math.abs(Math.sin(o*2))**.7),i,a),o,u)},56,s,a,e),d=(t,n,r,i,a=0)=>o((e,i)=>{let o=c(t,n,r,e*l,a),s=[t*(1+.012*(r-3)),0,r];return s[1]=b7(s[0],r)+.12,o.map((e,t)=>h7(s[t],e,i))},56,1,i,e),f=[[-6,.008],[-3.9,.085],[-3.85,.12],[-1.9,.23],[-1.85,.27],[.6,.43],[1.7,.4]],p=[[.2,.6],[1.6,.67],[5.4,.5],[9.4,.66],[12.2,.47]],m=[[-1.2,.008],[.5,.085],[.55,.11],[3,.27],[4,.25]],h=[[2.7,.385],[3.8,.42],[7,.34],[10,.41],[11.9,.29]];for(let[a,g,_,v,y]of[[0,f,p,.2,12.2],[-.74,m,h,2.7,11.9],[.74,m,h,2.7,11.9]]){let f=a?.6:1;u(a,g,g[0][0],g.at(-1)[0],n,70),u(a,_,v,y,t,90,0,.55*f),u(a,_,v,v+1.6,i,10,-.035,.55*f),d(a,_,v+1.6,i,-.03),o((e,t)=>{let n=e*l;return c(a,_,v+.55*f*(1-Math.abs(Math.sin(n*2))**.7)-.03*Math.sin(t*Math.PI),n,-.035*t)},112,4,r,e);for(let[e,t]of a?[[.5,.07]]:[[-3.9,.06],[-1.9,.09]])u(a,g,e,e+t,r,2,.012);for(let e of a?[9.2,11.2]:[4.2,8.2,11.4])u(a,_,e,e+.09,n,2,.018);u(a,_,y-.5,y,r,6,.006),u(a,_,y-.8,y,i,6,-.05),d(a,_,y-.7,i,-.04);let p=b7(a*1.11,y)+.12,m=a*1.11,h=s(new or(a?.13:.22,a?.8:1.5,28),r);if(h.rotation.x=Math.PI/2,h.position.set(m,p+.05,y+(a?-.15:.15)),!a)for(let e=0;e<9;e++){let t=Math.PI*(e/8*1.16-.08),n=s(new Ce(.045,.062,.34,14,1,!0),r);n.rotation.x=Math.PI/2,n.position.set(m+.335*Math.cos(t),p+.335*Math.sin(t)*(Math.sin(t)>0?1:.24),y-.1)}}u(0,f,-1.55,-1.05,a,6,.006);let g=[[-3.6,.03],[-1,.36],[1.6,.82],[3.4,1.14],[7.8,1.14],[8.6,1.3],[11.6,1.3],[12,1.1]];for(let t of[0,1])o((e,n)=>{let r=h7(-3.6,12,n),[i]=_7(g,r),a=2*e-1;return[a*i,b7(a*i,r)-.06+t*.28*(1-Math.abs(a)**3)*Math.min(1,i*1.5),r]},24,80,n,e);let _=[];for(let i of[-1,1]){for(let e=0;e<7;e++){let n=4.7+e*.52;s(new _r(.15-.008*Math.abs(e-3),24,16),e%3==1?r:t).position.set(i*.47,b7(.47,n)+.33,n)}for(let[e,t,n]of[[1.15,.22,.028],[1.19,.15,.018]])s(new ta(new Cn(Array.from({length:16},(n,r)=>{let a=h7(3.5,11.4,r/15);return new I(i*(e-.05+.02*Math.sin(r*2.1)),b7(e,a)+t,a)})),60,n,8),r);let a=[[.9,7.9,11.7],[1.3,8.5,11.9],[2.35,10.2,12.2]],c=b7(2.35,11.2)+.17;for(let t of[-1,1])o((e,n)=>{let r=h7(.9,2.35,e),[o,s]=_7(a,r);return[i*r,b7(r,h7(o,s,n))+.17+t*.05*(1-.5*e)*Math.sin(Math.PI*n)**.6,h7(o,s,n)]},14,30,n,e);let l=new z;l.position.set(i*2.35,c+.03,0),e.add(l);for(let e of[-1,1])o((t,n)=>[i*t*1.35,e*.026*(1-.7*t)*Math.sin(Math.PI*n)**.6,h7(h7(10.2,12.1,t),h7(12.2,12.9,t),n)],8,20,t,l);let u=s(new Ce(.04,.04,1.9,12),r);u.rotation.x=Math.PI/2,u.position.set(i*2.35,c+.03,11.2);let d=new z,f=1.25,p=.66,m=[],h=(e,t,n,r,i)=>{let a=new gn(Math.hypot(n-e,r-t),i,.13);a.rotateZ(Math.atan2(r-t,n-e)),a.translate((e+n)/2,(t+r)/2+.1,0),m.push(a)};h(-.33,0,p/2,0,.035),h(-.33,f,p/2,f,.03);for(let e of[-.33,p/2])h(e,0,e,f,.03);let g=p/3,v=f/6;for(let e=0;e<3;e++)for(let t=0;t<6;t++){let n=-.33+e*g,r=t*v;h(n,r,n+g,r+v,.012),h(n+g,r,n,r+v,.012)}s(ee(m),n,d);let y=s(new Ce(.07,.07,.5,16),r,d);y.rotation.z=Math.PI/2,d.position.set(i*.5,b7(.5,10.9)+.62,10.9),e.add(d),_.push([i,l,d])}return e.userData.open=e=>{let t=e*e*(3-2*e);for(let[e,n,r]of _)n.rotation.z=e*h7(Math.PI-.03,-.42,t),r.rotation.set(h7(-Math.PI/2,0,t),0,-e*.5*t)},e.userData.open(0),e}plumes(){let e=g(64,512,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#fff`),r.addColorStop(.12,`#ffc58a`),r.addColorStop(.5,`#6a3a5c`),r.addColorStop(1,`#000`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let n=0;n<7;n++){let r=30+n*46,i=e.createLinearGradient(0,r-14,0,r+14);i.addColorStop(0,`rgba(255,240,220,0)`),i.addColorStop(.5,`rgba(255,240,220,${.75-n*.1})`),i.addColorStop(1,`rgba(255,240,220,0)`),e.fillStyle=i,e.fillRect(0,r-14,t,28)}}),t=new Sn({map:e,blending:2,transparent:!0,depthWrite:!1,side:2,fog:!1});t.color.setRGB(.95,.72,.62);let n=new z;n.position.z=12;for(let[e,r,i]of[[0,.4,8],[-.82,.24,5],[.82,.24,5]]){let a=new H(new Ce(r,r*.12,i,24,8,!0),t);a.rotation.x=-Math.PI/2,a.position.set(e,b7(e,12)+.15,i/2),n.add(a)}return n}mesh(e,t,n){let r=new H(e,t);return r.castShadow=r.receiveShadow=!0,n.add(r),r}telescope(){return t7({M:this.M,sheet:this.sheet.bind(this),mesh:this.mesh.bind(this),seat:b7,lt:_7})}canoe(){let e=new z,{ti:t,dark:n,copper:r,slots:i,valve:a,dome:o,hole:s}=this.M,c=this.sheet.bind(this),l=1.04,u=.99,d=1.06,f=u*Math.cos(d)+.035,p=-1.5,m=1.78,h=[[-5.4,.012],[-3.4,.24],[-1.5,1.07],[7.5,1.09],[9.6,.5],[11.4,.012]],g=e=>.2*g7((e+5.4)/3.6,0,1)*g7((11.4-e)/3.4,0,1);c((e,t)=>{let n=h7(-5.4,11.4,t),[r]=_7(h,n),i=2*e-1,a=i*r,o=g7((1-Math.abs(i))*5,0,1),s=b7(a,n)-.04;return[a,h7(s,Math.max(b7(0,n),s)+g(n),o*(2-o)),n]},60,120,n,e);let _=e=>-Math.atan2(b7(0,e+.8)-b7(0,e-.8),1.6),v=[],y=[],b=[];for(let r=0;r<5;r++)for(let a of[-1,1]){let o=p+(r+.5)*m,s=new z,c=new z;s.position.set(a*l,b7(0,o)+.218,o),s.rotation.x=_(o),s.add(c),e.add(s);let d=1.768,f=-a*u/2;this.mesh(new gn(u,.026,d),t,c).position.set(f,0,0);let h=this.mesh(new wt(1.718,.94),i,c);h.rotation.set(-Math.PI/2,0,Math.PI/2),h.position.set(f,.0145,0);for(let e=0;e<4;e++)this.mesh(new gn(u*.9,.06,.02),n,c).position.set(f,-.04,(e-1.5)*d/4.4);v.push([a,s,c,r])}for(let t=0;t<5;t++){let i=p+(t+.5)*m,o=new z;e.add(o);let s=this.mesh(new gn(.15,.08,m),r,o);s.position.y=.16;for(let e=0;e<3;e++){let t=(e-1)*m/3,r=this.mesh(new Ce(.085,.1,.1,20),n,o),i=this.mesh(new hi(.07,.3,6,20),a,o);r.position.set(0,.24,t),i.position.set(0,.5,t)}y.push([o,b7(0,i)+.08,i,t])}let x=u*Math.sin(d)+.02,S=f+.02;for(let[n,i,a]of[[-3.8,p,0],[10.3,7.4,4]]){let o=new z,s=b7(0,i)+.19,l=b7(0,n)+g(n)-.02;o.position.set(0,s,i),e.add(o);for(let e of[-1,1])c((t,r)=>{let a=1-r,o=S*a**.8;return[e*o*(1-t),(l-s)*r*.9+x*a*t,(n-i)*r]},8,30,t,o);this.mesh(new ta(new dn(new I(0,x,0),new I(0,(l-s)*.9,n-i)),4,.012,8),r,o),b.push([o,a,s])}for(let[t,n]of[[-4.05,.12]]){let r=this.mesh(new _r(n,36,24),o,e);r.scale.set(1,.55,2.4),r.position.set(0,b7(0,t)+g(t),t)}let C=this.mesh(new or(.045,2.2,16),r,e);C.rotation.x=-Math.PI/2,C.position.set(0,b7(0,-5.8)+.04,-6.3);for(let t=0;t<9;t++)for(let n of[-1,1])c((e,r)=>{let i=7.75+t*.17+r*.06,a=_7(h,i)[0];return[n*a*h7(.62,.78,e),b7(0,i)+g(i)*.97+.004,i]},2,1,s,e);return e.userData.open=e=>{let t=t=>{let n=g7(e*1.8-t*.2,0,1);return n*n*(3-2*n)};for(let[e,n,r,i]of v){let a=t(i);n.position.x=e*h7(l,f,a),r.rotation.z=-e*d*a}y.forEach(([e,n,r],i)=>e.position.set(0,n-.75*(1-t(i)),r));for(let[e,n]of b){let r=t(n);e.scale.set(1,Math.max(.001,r),1),e.visible=r>.01}a.emissiveIntensity=3.2*g7(e*2-1,0,1)*(.92+.08*Math.random())},e.userData.open(0),e}bottles(){let e=new z,{copper:t,plain:n,hole:r}=this.M,i=this.sheet.bind(this);this.noz=[];let a=this.g.fx.dot.material.map,o=(o,s,c)=>{let l=b7(o,s),u=new z;u.position.set(o,l,s),e.add(u);let d=(e,t,n)=>[e,b7(o+e,s+t)-l+.03+n,t];((e,t,n,r)=>i((r,i)=>{let a=2*r-1,o=2*i-1;return d(a*e,.05+o*t,Math.max(Math.abs(a),Math.abs(o))>.97?5e-4:n)},32,32,r,u))(.19,.27,.005,n);for(let[e,n]of c?[[0,-.07],[0,.16]]:[[-.085,.05],[.085,.05]]){let a=(t,r,a,o,s)=>i((i,s)=>{let c=i*6.2832,l=h7(t,r,s);return d(e+Math.cos(c)*l,n+Math.sin(c)*l*1.55,h7(a,o,s))},40,1,s,u);a(.044,.06,.0085,.0055,t),a(0,.045,.007,.007,r)}for(let e of[-1,1])for(let t=0;t<5;t++){let n=.05+(t-2)*.115;i((t,r)=>{let i=t*6.2832;return d(e*.165+Math.cos(i)*.008*r,n+Math.sin(i)*.008*r,.0065)},10,1,r,u)}let f=[];for(let e=0;e<7;e++){let e=new mt(new vt({map:a,transparent:!0,depthWrite:!1,color:`#dfe8f0`,opacity:0}));e.layers.enable(4),u.add(e),f.push(e)}this.noz.push({g:u,P:f,x:o,z:s,e:0})};for(let e of[-1,1])for(let t of[4.6,6.1])o(e*3.3,t,1);return o(0,-5.6,0),o(0,13.4,0),e}spray(e){let t=this.g.f;if(this.kind!==`gas`)return;let n=t.jets&&!this.g.dead,r=this.g.t||0;this.rr0??=0;let i=(t.rr-this.rr0)/Math.max(e,.01);this.rr0=t.rr,this.noz.forEach((a,o)=>{let s=a.x?Math.sign(a.x)*i*3:0,c=Math.sin(r*(5.3+o)+o*2.1)>.86?.55:0,l=n?t.retro?1:g7(Math.max(s,c),0,1):0,u=a.f=(a.f||0)+(+!!t.retro-(a.f||0))*Math.min(1,e*9);a.e+=(l-a.e)*Math.min(1,e*22),a.P.forEach((e,t)=>{let n=(t/7+r*4.5)%1,i=a.e*(1-n)**1.5;e.visible=i>.01,e.position.set(0,.05+n*h7(2.6,1.1,u),h7(.1+n*n*1.9,-(n**1.7)*4.6,u)),e.scale.setScalar(.1+.16*u+n*h7(1.15,2.3,u)),e.material.opacity=i*h7(.42,.3,u)})})}move(e){let t=this.g;for(let[n,r,i]of[[`lens`,this.lens,Math.abs(t.f.roll)>.3&&t.pip],[`radar`,this.radar,t.sar?.on]]){let a=r.userData.k||0,o=this.kind===n?g7(a+(i?e:-e)/2.4,0,1):0;(o!==a||n===`radar`&&o>0)&&(a===0&&o>0&&this.kind===n&&t.audio.hydraulics(!0),n===`lens`&&a===0&&(r.userData.s=t.f.roll<0?1:-1),r.userData.k=o,r.userData.open(o,r.userData.s))}}get carried(){return this.kind}get spec(){return c[this.kind]}set(e){let t=this.g,n=t.f;this.kind=e,this.decoy.userData.open(0),this.decoy.visible=e===`decoy`,this.lens.visible=e===`lens`,this.radar.visible=e===`radar`,this.gas.visible=e===`gas`,this.low.visible=n.tough=e===`low`,n.sprint=!1,n.light=e===`none`&&!this.dropped,n.jets=n.film=!1,n.lean=0,t.plane.ridge.visible=(e===`none`||e===`gas`||e===`low`)&&!this.dropped,t.plane.blade&&(t.plane.blade.visible=t.plane.ridge.visible),n.load=c[e].kg,n.cdx=c[e].cd,t.recon.fit(e===`lens`)}use(){let e=this.g;if(this.kind===`radar`)return e.sar.toggle();if(this.kind===`decoy`)return this.drop();if(this.kind===`lens`)return this.bank();if(this.kind===`gas`)return this.jet();if(this.kind===`low`)return this.dive();if(!this.dropped)return this.film();e.msg(`The decoy is gone`,3),e.audio.deny()}bank(){let e=this.g,t=e.f;if(t.lean)return t.lean=0,e.audio.hydraulics(!1),e.msg(`Wings level`,4);let n=t.ground||e.land.on||e.world.mode!==`high`?`Not here`:e.tank.on||t.form?`Not beside the tanker`:null;if(n)return e.msg(n,3),e.audio.deny();e.warp=1,this.lead(),e.audio.hydraulics(!0),e.audio.jolt(.4),e.msg(e.pip?`Banking towards the target`:`Banking towards the target. Camera <kbd>C</kbd>`,6)}lead(){let e=this.g,t=e.f,n=e.recon.cross();t.lean=(n<0?-1:1)*g7(1.52-Math.abs(n),.52,1.15)}film(){let e=this.g,t=e.f;if(!t.light)return e.msg(`Nothing to use`,3),e.audio.deny();if(t.ground||e.land.on)return e.msg(`Not here`,3),e.audio.deny();if(!t.cool)return e.msg(`The coolant is used up`,3),e.audio.deny();t.film=!t.film,e.audio.clunk(),e.audio.hydraulics(t.film),e.msg(t.film?`Coolant flowing from the nose`:`Coolant off. Watch the skin`,4)}hang(e){let t=this.g,n=t.f;if(n.lean){let e=this.eye&&!t.pip;this.eye=t.pip,e||this.kind!==`lens`||t.land.on||n.ground||n.form||t.sam.on||t.phase===`egress`?(n.lean=0,this.eye=!1):t.recon.aim&&t.pip&&this.lead()}n.film&&n.cool<14&&!this.warm&&(this.warm=!0,t.audio.alarm(),t.msg(`Coolant nearly gone. Slowing down`,6))}dive(){let e=this.g,t=e.f,n=t.ground||e.land.on||e.land.down||!e.away()?`Not here`:e.tank.on||t.form?`Not beside the tanker`:t.up?`Not on boron`:t.out?`Engines out. Relight <kbd>E</kbd>`:t.mode?null:`Light the ramjet first <kbd>E</kbd>`;if(n&&!t.sprint)return e.msg(n,3),e.audio.deny();t.sprint=!t.sprint,t.thr=1,t.put=null,t.hands=!1,t.seek=0,t.ap=!0,e.warp=1,e.audio.clunk(),e.audio.hydraulics(!0),e.nav.dirty(),t.sprint&&e.msg(`Low sprint on. Speed <kbd>R</kbd> <kbd>F</kbd> Back up <kbd>Y</kbd>`,7)}jet(){let e=this.g,t=e.f,n=t.ground||e.land.on?`Not here`:e.tank.on||t.form?`Not beside the tanker`:t.gas?null:`The gas is used up`;if(n)return e.msg(n,3),e.audio.deny();t.jets=!t.jets,e.audio.clunk(),e.msg(t.jets?`Thrusters on`:`Thrusters off`,3)}drop(){let e=this.g,t=e.f,n=t.ground||e.land.on||e.world.mode!==`high`?`Not here`:e.tank.on||t.form?`Not beside the tanker`:t.gear>.1?`Gear up first`:null;if(n)return e.msg(n,3),e.audio.deny();e.warp=1,this.dropped=!0,this.set(`none`),this.live=v7,this.t=0,this.split=this.told=!1,this.hdg0=t.hdg,this.alt0=t.alt,this.v0=t.v,this.v=0,this.rel.set(0,0,0),this.free.add(this.decoy),this.decoy.visible=!0,this.free.visible=!0,e.audio.clunk(),e.audio.jolt(.9),e.shake=Math.max(e.shake||0,.8),e.nav.dirty(),e.sam.on&&e.sam.t<18.5?(e.sam.fooled=!0,e.msg(`Decoy away. The missile is following it`,6)):e.msg(`Decoy away. Now turn off its track &nbsp; <kbd>V</kbd> watch`,7)}get lure(){return this.live>0&&!!this.split}update(e,t,n){let r=this.g,i=r.f;if(this.hang(e),this.move(e),this.spray(e),this.kind===`low`&&this.low.userData.wear(e,i,r.plane),this.live<=0)return;this.live-=e,this.t+=e;let a=this.t;if(a>3&&(Math.abs(rp(i.hdg-this.hdg0))>.16||Math.abs(i.alt-this.alt0)>5e3)&&(this.split=!0),this.lure&&!this.told&&(this.told=!0,r.msg(`They are following the decoy`,6)),this.live<=0||r.phase===`land`||r.dead){this.live=0,this.free.visible=!1,r.dead||r.msg(`The decoy has burned out`,5);return}this.v=a<1.3?-1.5*a:Math.min(75,this.v+17*e);let o=this.v0+this.v,s=Math.cos(i.gam)*i.v,c=a<1.3?6.2*a:8.1*Math.exp(-(a-1.3)*.5);this.vr.set(Math.sin(this.hdg0)*o-Math.sin(i.hdg)*s,c-(a<20?0:Math.sin(i.gam)*i.v),-Math.cos(this.hdg0)*o+Math.cos(i.hdg)*s),this.rel.addScaledVector(this.vr,e);let l=this.rel.length(),u=l>22e3?22e3/l:1;this.free.position.copy(t).addScaledVector(this.rel,u),this.free.rotation.set(0,-this.hdg0,0,`YXZ`),this.decoy.visible=l<6e3,this.decoy.userData.open(g7((a-.7)/1.8,0,1));let d=a>1.3,f=this.free.position.distanceTo(n.position),p=.85+.3*Math.random();this.glow.visible=d,this.fire.visible=d&&l<6e3,this.fire.scale.z=p*(1+.5*Math.exp(-(a-1.3))),this.glow.position.set(0,.94,13.2),this.glow.scale.setScalar(Math.max(1.5,f*.01)*p*(1+1.4*Math.exp(-(a-1.3)*2))),this.glow.material.color.setRGB(4.5,2.7,1.5).multiplyScalar(f>21e3?.5:1),d&&!this.lit&&(this.lit=!0,r.audio.whoosh(.6))}},S7=[`none`,`decoy`,`lens`,`radar`,`gas`,`low`],C7=e=>-9-e*4.4,w7=-34.4,T7={none:.95,decoy:1.25,lens:1.2,radar:1.2,gas:.95,low:1.2},E7=[[-28.6,-26,-24.9,-19],[-28.6,-26,-14.5,27.9],[26,28.6,-24.9,27.9],[-53.5,-33.8,-6.7,-6.5],[-53.5,-33.8,-33.3,-33.1],[-53.6,-52.2,-33.2,-6.6],[-47.6,-38.2,-3.1,-.1]],e9={home:[-43,-1.6,-Math.PI/2],work:[14,-5,Math.PI]},t9=[0,2.35,2.7],n9=4.2,r9={none:`Load the coolant, for speed`,decoy:`Load the decoy drone`,lens:`Load the long lens`,radar:`Load the side radar`,gas:`Load the gas thrusters`,low:`Load the armour, for a low sprint`},i9={none:[`До М 13 вместо 10`,`На 25 минут`],decoy:[`Уводит радары, ракеты, перехватчики`,`Один раз. Тяжёлая`],lens:[`Вдвое резче, инфракрасная съёмка`,`Смотрит вбок. 10 кадров`],radar:[`Снимки за 170 км`,`Не быстрее М 7. Выдаёт за минуту`],gas:[`Быстрый крен, ровный кадр, торможение`,`Газа на 75 секунд`],low:[`М 3,2 на 300 м, под радарами`,`Тяжёлая. У целей зенитки`]},a9=(e,t,n)=>(n=Math.max(0,Math.min(1,(n-e)/(t-e))))*n*(3-2*n),o9=(e,t,n)=>new I(e,t,n),s9=class{constructor(e){this.g=e,this.done=this.open=!1;let t=this.group=new z;e.field.group.add(t);let n=w(`#8a7327`,.7,.3),r=w(`#22241f`,.8,.2),i=w(`#141414`,.92),a=w(`#4b2f22`,.95),o=w(`#8a8d8c`,.4,.8),s=w(`#aeb8bc`,.9),c=w(`#8f8a7d`,.35,.8),l=w(`#7a1c18`,.7),u=Math.min(...Array.from({length:36},(e,t)=>oe(0,-5.5+t*.5)));this.at=S7.map((d,f)=>{let p=new z,m=![`none`,`gas`,`low`].includes(d),h=m?-4.8:-3.4,g=m?11.6:1.4,_=.62;p.position.set(w7+h,0,C7(f)),p.rotation.y=-Math.PI/2,t.add(p);for(let e of[-1,1])F(.11,.16,g-h,n,e*_,.52,(h+g)/2,p);for(let e=h+.3;e<=g;e+=(g-h-.6)/(m?6:3))F(_*2,.1,.12,n,0,.5,e,p);for(let e of m?[h+.9,(h+g)/2,g-.9]:[h+.7,g-.7]){y([-.62-.2,.29,e],[.8200000000000001,.29,e],.04,o,p,10);for(let t of[-1,1])P(.29,.29,.17,i,t*.78,.29,e,p,26).rotation.z=Math.PI/2,P(.15,.15,.18,n,t*.78,.29,e,p,18).rotation.z=Math.PI/2,F(.08,.16,.1,n,t*_,.4,e,p)}y([0,.5,g],[0,.28,g+1.3],.035,n,p,8),y([-.3,.28,g+1.3],[.3,.28,g+1.3],.025,n,p,8);let v=null;if(m){v=e.stores[d].clone(),v.visible=!0;{let e=[];v.traverse(t=>{(!t.visible||t.isSprite)&&e.push(t)}),e.forEach(e=>e.removeFromParent())}v.position.set(0,1-u,0),C(v),p.add(v);for(let e=-3.6;e<=11;e+=2.4){let t=oe(0,e)+1-u-.06;for(let r of[-1,1])y([r*_,.58,e],[r*.34,t-.05,e],.035,n,p,8);F(.86,.09,.16,a,0,t-.04,e,p)}}else if(d===`none`){let e=P(.62,.62,3,s,0,1.32,-1,p,40);e.rotation.x=Math.PI/2;for(let e of[-1,1]){let t=new H(new _r(.62,36,18),s);t.scale.z=.42,t.position.set(0,1.32,-1+e*1.5),t.castShadow=t.receiveShadow=!0,p.add(t)}for(let e of[-2,0])P(.65,.65,.09,l,0,1.32,e,p,40).rotation.x=Math.PI/2,F(1.1,.3,.12,n,0,.72,e,p);P(.1,.1,.22,o,0,1.98,-1,p,16);{let e=new H(new xt(.13,.018,8,24),l);e.rotation.x=Math.PI/2,e.position.set(0,2.12,-1),p.add(e)}for(let e=0;e<4;e++){let t=new H(new xt(.42-e*.015,.04,8,36),i);t.rotation.x=Math.PI/2,t.position.set(0,.62+e*.07,1),t.castShadow=!0,p.add(t)}y([0,1.32,.85],[0,.9,1],.04,i,p,8)}else if(d===`low`){let t=e.stores.M.paint,n=e.stores.M.ti,r=(e,n,r,i,a,o,s=0)=>{let c=F(e,.05,n,o,r,i,a,p);return c.rotation.z=s,o===t&&s7(c,e,n),c};v=new z;for(let e=0;e<6;e++){let i=r(1.5-e*.06,3.3-e*.22,0,.66+e*.115,-1+e%2*.07,e%3==2?n:t);p.remove(i),v.add(i);for(let t of[-1,1]){let n=F(1.3,.06,.1,a,0,.72+e*.115,-1+t*(1.2-e*.08),v);e===5&&(n.visible=!1)}}p.add(v);for(let e of[-1,1]){let t=F(.5,.05,.74,w(`#24343a`,.04,.5),e*.33,1.62,-.75,v);t.rotation.x=.9,F(.58,.07,.82,n,e*.33,1.585,-.72,v).rotation.x=.9}C(v)}else{for(let e of[-1,1])for(let t=0;t<4;t++)for(let n of[.98,1.66]){let r=new H(new _r(.31,30,20),c);r.position.set(e*.36,n,-2.6+t*.98),r.castShadow=r.receiveShadow=!0,p.add(r),P(.035,.035,.12,o,e*.36,n+.34,-2.6+t*.98,p,10)}for(let e of[-1,1])for(let t of[.98,1.66])y([e*.36,t+.38,-2.7],[e*.36,t+.38,.5],.014,o,p,8);for(let e of[-1,1])for(let t of[-3.05,-1.05,.85])y([e*.72,.58,t],[e*.72,2.1,t],.03,n,p,8);for(let e of[-1,1])for(let t of[1.32,2.1])y([e*.72,t,-3.05],[e*.72,t,.85],.022,n,p,8);for(let e of[-3.05,.85])y([-.72,2.1,e],[.72,2.1,e],.022,n,p,8)}let b=new z;b.position.set(1.16,0,h-.06),p.add(b);for(let e of[-.42,.42])y([e,.5,.06],[e,.96,.05],.022,r,b,8);y([-.42,.54,.12],[-.6,.54,.12],.03,n,b,8);let S=document.createElement(`canvas`);S.width=1024,S.height=640;let T=new yr(S);T.colorSpace=Ct,T.anisotropy=16;let E=new ar({map:T,emissiveMap:T,emissive:`#ffffff`,emissiveIntensity:.035,roughness:.75}),D=new H(new wt(1.15,.72),E);D.position.set(0,1.28,-.012),D.rotation.set(-.16,Math.PI,0,`YXZ`),b.add(D);let O=F(1.19,.76,.02,r,0,1.28,.006,b);O.rotation.x=.16;let k=new H(new _r(.05,18,12),x(.1,.1,.09));return k.userData.own=!0,k.position.set(0,1.72,.05),b.add(k),C(p,[v,b].filter(Boolean)),{k:d,T:p,item:v,cv:S,tx:T,m:E,lamp:k,w:T7[d],a:h-.25,b:g+.6}}),this.shed(t,o,r,n),this.lift(t,n,r,o),this.rope=new z;for(let e of[-.5,.5])for(let t of[-1.2,8.2])y([e,0,t],[0,n9,3.5],.016,o,this.rope,8),P(.06,.06,.18,n,e,.06,t,this.rope,12);F(.34,.55,.26,n,0,4.62,3.5,this.rope);{let e=new H(new xt(.13,.035,10,24,4.6),r);e.position.set(0,4.25,3.5),this.rope.add(e)}C(this.rope),this.fall=new z;for(let e of[-.09,.09])P(.014,.014,1,o,e,.5,0,this.fall,6);this.fall.position.set(0,4.88,3.5),this.rope.add(this.fall),this.rope.visible=!1,this.rope.userData={fall:this.fall,top:n9},e.plane.body.add(this.rope),this.steel={st:o,yel:n,dk:r},this.show(),addEventListener(`keydown`,t=>{t.code===`KeyE`&&!t.repeat&&!e.paused&&e.phase===`walk`&&this.open&&this.near&&this.take(this.near.k)})}shed(e,t,n,r){let i=g(512,512,(e,t,n)=>{e.fillStyle=`#5a5e52`,e.fillRect(0,0,t,n);for(let r=0;r<t;r+=32){let t=e.createLinearGradient(r,0,r+32,0);t.addColorStop(0,`rgba(0,0,0,.30)`),t.addColorStop(.5,`rgba(255,255,255,.09)`),t.addColorStop(1,`rgba(0,0,0,.30)`),e.fillStyle=t,e.fillRect(r,0,32,n)}e.fillStyle=`rgba(12,10,8,.5)`;for(let r=0;r<n;r+=256)e.fillRect(0,r,t,4);k(e,t,n,34,.5,`86,46,22`,80),_(e,t,n,5e3,.2)},{repeat:[1,1]}),a=new ar({map:i,roughness:.78,metalness:.3,side:2}),o=w(`#3d443a`,.6,.45),s=new z,c=-33.9,l=-53.4,u=-6.6,d=-33.2,f=5.3,p=4.1;e.add(s);let m=(e,t,n)=>{let r=new di;r.setAttribute(`position`,new B(e.flat(),3)),r.setAttribute(`uv`,new B([0,0,t,0,t,n,0,n],2)),r.setIndex([0,1,2,0,2,3]),r.computeVertexNormals();let i=new H(r,a);i.castShadow=i.receiveShadow=!0,s.add(i)};m([[-53.699999999999996,p,-6.1],[-53.699999999999996,p,-33.7],[-32.6,5.38,-33.7],[-32.6,5.38,-6.1]],9,8),m([[l,0,u],[l,0,d],[l,p,d],[l,p,u]],9,2);for(let e of[u,d])m([[c,0,e],[l,0,e],[l,p,e],[c,f,e]],8,2);for(let e=0;e<=S7.length;e++){let t=u-e*26.6/S7.length;for(let e of[c,-43.65,-53.25]){let n=f+-1.2000000000000002*(c-e)/19.5;F(.16,n,.16,o,e,n/2,t,s),F(.4,.05,.4,o,e,.03,t,s)}y([-32.699999999999996,5.28,t],[l,4.02,t],.07,o,s,8)}for(let[e,t]of[[c,5.14],[-43.65,4.56]])F(.14,.24,26.6,o,e,t,-19.900000000000002,s);let h=g(256*S7.length,256,(e,t,n)=>{for(let t=0;t<S7.length;t++)e.fillStyle=`#7a1c18`,e.fillRect(t*256,0,256,n),e.fillStyle=`#ddd4b8`,e.font=`600 200px Oswald`,e.textAlign=`center`,e.fillText(t+1,t*256+128,202);_(e,t,n,3e3,.25)}),v=new ar({map:h,roughness:.8}),b=x(4.2,2.9,1.5);for(let e=0;e<S7.length;e++){let t=new wt(.52,.52),r=t.attributes.uv;for(let t=0;t<4;t++)r.setX(t,(e+r.getX(t))/S7.length);let i=new H(t,v);i.rotation.y=Math.PI/2,i.position.set(-33.809999999999995,5.14,C7(e)),s.add(i),y([c,5.2,C7(e)+1.1],[-33.4,5.25,C7(e)+1.1],.02,n,s,6),P(.07,.24,.16,n,-33.4,5.17,C7(e)+1.1,s,18),P(.1,.1,.05,b,-33.4,5.08,C7(e)+1.1,s,14).castShadow=!1}let S=new we(new V(1,.72,.42),26,34,1.5);S.position.set(-35.1,4.4,-19.900000000000002),e.add(S),F(19.5,.05,26.6,w(`#4d4a43`,.95),-43.65,.012,-19.900000000000002,s).castShadow=!1;for(let e=0;e<=S7.length;e++)F(5,.006,.1,w(`#a58a35`,.85),-36.4,.041,u-e*26.6/S7.length+(e?e===S7.length?.3:0:-.3),s).castShadow=!1;for(let e=0;e<9;e++){let t=-7.8-e*2.5,n=e%3;if(n===0){F(.7,.06,1.9,w(`#5c4a33`,.9),-52.8,.92,t,s);for(let e of[-.85,.85])F(.6,.9,.06,o,-52.8,.45,t+e,s);F(.3,.22,.5,w(`#7a1c18`,.6),-52.8,1.06,t+.3,s)}else if(n===1)for(let e of[-.35,.35])P(.29,.29,.88,w(e<0?`#4d5a40`:`#6a2a1c`,.7,.3),-52.8,.47,t+e,s,22);else for(let e=0;e<3;e++)P(.11,.11,1.5,w(`#4a6a80`,.5,.4),-53,.78,t+(e-1)*.28,s,16)}C(s)}lift(e,t,n,r){let i=this.crane=aa(`crane`),a=w(`#a8742a`,.6,.25),o=this.turn=new z,s=this.boom=new z;e.add(i),F(2.3,.12,5.4,n,0,1.22,1.5,i);for(let e of[-.9,3.9])for(let t of[-1,1])F(.9,.16,.2,a,t*1.5,1.1,e,i),P(.05,.05,1,r,t*1.9,.56,e,i,12),P(.22,.24,.06,a,t*1.9,.05,e,i,18);o.position.set(0,1.35,t9[2]),i.add(o),P(.75,.8,.25,n,0,.05,0,o,30),F(1.5,.9,1.7,a,.15,.6,.5,o),F(2.1,.75,.7,n,0,.62,1.45,o),F(.75,1.25,1.2,a,-.85,.95,-.45,o),F(.7,.55,.04,w(`#070a0c`,.06,.7),-.85,1.2,-1.06,o),F(.04,.55,.9,w(`#070a0c`,.06,.7),-1.24,1.2,-.45,o),C(o),s.position.set(.15,t9[1]-1.35,.3),o.add(s),this.parts=[[.46,.56,a],[.36,.45,t],[.27,.35,a]].map(([e,t,i],a)=>{let o=new z;if(F(e,t,7.2,i,0,0,-3.6,o),a<2)F(e+.07,t+.07,.22,n,0,0,-7.1,o);else{F(.12,.5,.5,n,0,-.1,-7.2,o);let e=P(.2,.2,.16,r,0,-.05,-7.35,o,20);e.rotation.z=Math.PI/2}return C(o),s.add(o),o});let c=this.ram=P(.09,.09,2.2,r,.15,.8,-1.2,o,14);c.rotation.x=-1.2,this.park()}beam(){let e=this.g,t=e.plane.body,{st:n,yel:r,dk:i}=this.steel,a=e.stores.low,o=3.5,s=4.9;a.userData.wear(0,e.f,e.plane),a.userData.lift.position.y=0,t.updateWorldMatrix(!0,!0),this.yoke?.traverse(e=>e.geometry?.dispose()),this.yoke?.removeFromParent();let c=this.yoke=new z,l=a.userData.eyes.map(({home:e,p:n})=>t.worldToLocal(e.localToWorld(n.clone()))),u=Math.min(...l.map(e=>e.z)),d=Math.max(...l.map(e=>e.z)),f=(u+d)/2;F(.2,.3,d-u+.5,r,0,o,f,c);for(let e of[u-.25,d+.25])F(.26,.36,.06,i,0,o,e,c);for(let e of l)for(let t of[-1,1])y([t*.09,3.36,e.z],[t*e.x,e.y+.05,e.z],.011,n,c,6),P(.045,.05,.09,i,t*e.x,e.y+.045,e.z,c,10);for(let e of[-1,1])y([0,3.64,f+e*(d-u)*.36],[0,s,f],.022,n,c,8);F(.34,.55,.26,r,0,5.32,f,c);{let e=new H(new xt(.13,.035,10,24,4.6),i);e.position.set(0,4.95,f),c.add(e)}C(c);let p=new z;for(let e of[-.09,.09])P(.014,.014,1,n,e,.5,0,p,6);return p.position.set(0,5.58,f),c.add(p),c.userData={fall:p,top:s},t.add(c),f}reachTo(e){this.crane.updateMatrixWorld(!0);let t=this.turn.worldToLocal(e.clone()),n=Math.atan2(-t.x,-t.z);this.turn.rotation.y+=n,this.turn.updateMatrixWorld(!0);let r=this.turn.worldToLocal(e.clone()).sub(this.boom.position),i=Math.hypot(r.y,r.z);this.boom.rotation.x=Math.atan2(r.y,-r.z);let a=Math.max(0,i-7.35)/2;this.parts[1].position.z=-a,this.parts[2].position.z=-2*a,this.ram.visible=!1}park(){let[e,t,n]=e9.home,r=this.crane;r.position.set(e,0,t),r.rotation.y=n,this.turn.rotation.y=0,this.boom.rotation.x=.045;for(let e of this.parts)e.position.z=0;this.parts[1].position.z=-.25,this.parts[2].position.z=-.5,this.ram.visible=!0}letter(){let e=this.g.guide;this.en=e;for(let{k:t,cv:n,tx:r}of this.at){let i=n.getContext(`2d`),a=c[t],o=(e,t,n,r,a=500)=>{i.font=`${a} ${n}px Oswald`,i.fillStyle=r,i.fillText(e,56,t,912)};i.fillStyle=`#d6cdb0`,i.fillRect(0,0,1024,640),i.strokeStyle=`#2b2a24`,i.lineWidth=8,i.strokeRect(20,20,984,600);for(let[e,t]of[[44,44],[980,44],[44,596],[980,596]])i.fillStyle=`#55524a`,i.beginPath(),i.arc(e,t,9,0,7),i.fill();i.textAlign=`left`,i.textBaseline=`alphabetic`,o(a.ru.toUpperCase(),158,98,`#1d1c18`,600),e&&o(a.en,226,56,`#4a473d`),i.fillStyle=`#2b2a24`,i.fillRect(56,262,912,4);let[s,l]=e?[a.a,a.b]:i9[t];o(s,344,50,`#1d1c18`),o(l,418,50,`#8a1f18`),i.fillStyle=`#1d1c18`,i.fillRect(56,484,92,92),i.fillStyle=`#d6cdb0`,i.font=`600 70px Oswald`,i.textAlign=`center`,i.fillText(`E`,102,555),i.textAlign=`left`,i.fillStyle=`#1d1c18`,i.font=`500 54px Oswald`,i.fillText(e?`Load it`:`ПОГРУЗИТЬ`,176,550),r.needsUpdate=!0}}begin(){if(this.g.planned)return this.open=this.done=!0,this.near=null,this.kind=this.g.loadout.kind,this.bare(),this.show(),this.letter();this.open=!0,this.done=!1,this.kind=null,this.near=null,this.g.stores.set(`none`),this.bare(),this.show(),this.letter()}bare(){let e=this.g.plane;e.ridge.visible=!1,e.blade&&(e.blade.visible=!1)}show(){for(let e of this.at){let t=e.k===this.kind;e.item&&(e.item.visible=!t),e.lamp.material.color.setRGB(...t?[.25,2.6,.45]:[.012,.012,.01])}}ready(){let e=this.g;return!this.open||this.done||!e.guide?!0:(e.t>(this.told||0)&&(this.told=e.t+5,e.msg(`Choose equipment first, in the shed past the sandbags`,5)),!1)}settle(){this.open&&!this.done&&(this.done=!0,this.kind=this.g.loadout.kind,this.g.stores.set(this.kind),this.show())}take(e){let t=this.g,n=t.stores;if(t.secret.sat)return t.audio.deny();this.kind===e||this.busy||(this.busy=!0,t.audio.clunk(),t.audio.hydraulics(!0),t.fade(1,.3),t.msg&&t.msg(``,0),setTimeout(()=>{if(t.phase!==`walk`){this.busy=!1;return}let r={...t.walk};t.loadout.pick(e),this.kind=e,this.done=!0,this.show(),t.phase=`fit`,t.view=`cine`,t.cine(!0),document.pointerLockElement&&document.exitPointerLock();{let[e,t,n]=e9.work;this.crane.position.set(e,0,t),this.crane.rotation.y=n}let i=t.plane.body;i.updateWorldMatrix(!0,!1);let a=e===`low`?this.beam():3.5,o=i.localToWorld(o9(0,12.2,a));this.reachTo(o);let s=e===`low`?this.yoke:this.rope,l=s.userData.fall,u=s.userData.top,d=[n.decoy,n.lens,n.radar].find(e=>e.visible),f=e===`low`,p=f?[n.low.userData.lift]:d?[d]:[t.plane.ridge],m=f?0:1.35,h=!1,g=e=>{s.position.y=e,l.scale.y=Math.max(.05,12.2-e-u-.68)},_=e=>{for(let t of p)t.position.y=e;g(m+e)};s.visible=!0,_(3.4);let v=e===`none`?[o9(-6.4,9.4,9),o9(-5.2,8.4,5.5),o9(0,5.6,-3),o9(0,4.4,-9)]:f?[o9(-16.5,8.4,-32),o9(-14.5,7.6,-29.5),o9(0,6.6,-15.5),o9(0,4.6,-15.5)]:[o9(-9.4,9.2,15),o9(-7.8,9.8,11.5),o9(0,6.4,1),o9(0,5,1.5)],y=()=>{_(0),s.visible=!1,this.puff(0),this.park()};t.run([{d:5.2,fov:40,on:()=>t.fade(0,.5),cam:(n,r)=>{let i=1-a9(.2,3.3,r);if(_(3.4*i**1.25),!h&&r>3.25&&(h=!0,t.audio.play(`hook`,{g:.9,out:!0}),t.audio.jolt(.7)),r>3.7&&g(Math.min(f?4.6:6.4,m+5*(r-3.7)**2)),e===`gas`&&this.puff(r>3.9&&r<4.9?2.2*Math.max(0,Math.sin((r-3.9)*19)):0),e===`none`&&r>3.5&&Math.random()<.5){let e=Math.random()<.5?-1:1;t.field.vapor.emit(e*.5,5,-15-Math.random()*3,e*.6,.1,-.3,1.6,.16,.16,1.6)}let a=n*n*(3-2*n);t.lookAt(v[0].clone().lerp(v[1],a),v[2].clone().lerp(v[3],a))}}],()=>{y(),t.fade(1,.01),Object.assign(t.walk,r,{vx:0,vz:0}),t.phase=`walk`,t.view=`walk`,t.cine(!1),this.busy=!1,setTimeout(()=>{t.fade(0,.6),t.msg(`${c[e].en} on board. Climb the ladder, or choose again`,7)},120)})},330))}puff(e){let t=this.g.stores,n=this.g.t||0;for(let r of t.noz)r.P.forEach((t,r)=>{let i=(r/7+n*4.5)%1,a=e*(1-i)**1.5;t.visible=a>.01,t.position.set(0,.05+i*2.6,.1+i*i*1.9),t.scale.setScalar(.1+i*1.15),t.material.opacity=a*.42})}update(){let e=this.g,t=e.phase;if(![`intro`,`walk`,`fit`,`board`].includes(t)||e.kam){t===`cockpit`&&(this.settle(),this.open||this.kind!==e.stores.kind)&&(this.open=!1,this.kind=e.stores.kind,this.show());return}if(this.open||t!==`intro`&&t!==`walk`||this.begin(),t===`board`&&this.settle(),!this.open||(this.en!==e.guide&&this.letter(),this.near=null,t!==`walk`))return;let n=e.walk,r=.34,i=2.6;for(let[e,t,i,a]of E7){let o=n.x-e+r,s=t+r-n.x,c=n.z-i+r,l=a+r-n.z,u=Math.min(o,s,c,l);u>0&&(u===o?n.x-=o:u===s?n.x+=s:u===c?n.z-=c:n.z+=l)}for(let e of this.at){let t=n.z-e.T.position.z,a=e.T.position.x-n.x,o=e.w+r,s=e.a-r,c=e.b+r;if(Math.abs(t)<o&&a>s&&a<c){let e=o-Math.abs(t);e<Math.min(a-s,c-a)?n.z+=Math.sign(t||1)*e:n.x-=a-s<c-a?-(a-s):c-a}let l=Math.hypot(Math.max(0,Math.abs(t)-e.w),Math.max(0,e.a-a,a-e.b));l<i&&(i=l,this.near=e)}if(!e.guide)return;let a=!!e.secret.sat;if(this.near&&!this.busy){if(e.t>(this.next||0)||this.was!==this.near||this.w0!==a){this.next=e.t+.5,this.was=this.near,this.w0=a;let t=this.near.k,n=c[t];e.msg(`${this.kind===t?`${n.en} on board. Climb the ladder`:a?`${n.en}. Load it when the satellite has passed &nbsp; <kbd>Enter</kbd> skip`:`${r9[t]} <kbd>E</kbd>`}`,.8)}}else if(this.was=null,!this.done&&e.secret.passed&&!e.secret.sat&&(e.t>(this.hint||0)||e.t<(this.till||0)&&e.t>this.again)){e.t>(this.hint||0)&&(this.hint=e.t+14,this.till=e.t+6),this.again=e.t+.3;let t=Math.atan2(-(w7-n.x),-(C7(2)-n.z))-n.yaw,r=Math.atan2(Math.sin(t),Math.cos(t));e.msg(`Choose equipment, in the shed ${Math.abs(r)<.6?`ahead`:Math.abs(r)>2.2?`behind you`:r>0?`on your left`:`on your right`}`,this.till-e.t)}}},c9=6.3,l9=(e,t,n)=>Math.max(t,Math.min(n,e)),u9=1152,d9=800,f9=1024,p9=56/d9,m9=`float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }`,h9=`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,g9=`varying vec2 v; uniform sampler2D t; uniform float row,n; uniform vec4 J[4]; uniform vec3 S[8]; uniform float T,lps; ${m9}
  float E(vec2 p){ return texture2D(t,p).r; }
  void main(){ float r=gl_FragCoord.y, back=mod(row-floor(r)+${f9}.,${f9}.), x=gl_FragCoord.x, abs_=row-back; if(back>=n) discard; vec2 e=vec2(1./${u9}.,1./${d9}.),u=vec2(v.x,.5-(back+.5)*e.y); float a=E(u),m=0.; for(int i=0;i<8;i++){ float k=float(i); m+=E(u+vec2(cos(k*2.4),sin(k*2.4))*e*sqrt((k+.5)/8.)*9.); } m/=8.; a=max(a+(a-m)*.9,a*.35);
    vec2 c=vec2(floor(x),mod(abs_,4096.)); float s=0.; for(int i=0;i<4;i++) s-=log(max(1e-3,h(c+float(i)*37.)))*.25; float o=a*(.45+.55*s); o+=step(.985,h(c+5.))*smoothstep(.30,.75,a)*1.6; // roofs and walls that happen to stand square to the beam
    for(int i=0;i<8;i++) if(S[i].z>0.){ vec2 q=(u-S[i].xy)/e; o+=S[i].z*(exp(-dot(q,q)*.09)*3.+exp(-abs(q.y)*1.1)*.9/(1.+abs(q.x)*.09)+exp(-abs(q.x)*1.1)*.5/(1.+abs(q.y)*.16)); }
    o+=.010+.012*h(c+9.); float time=T-back/lps; for(int i=0;i<4;i++) if(J[i].x>0.){ float beam=pow(max(0.,1.-abs(fract(time/J[i].w)-.5)*2.*J[i].w/1.0),1.5), w=J[i].x*beam, p=mod(x+abs_*J[i].z,J[i].y); o+=w*(step(p,26.)*(.6+.8*h(c+21.))+.05); }
    gl_FragColor=vec4(o,0.,0.,1.); }`,_9=`varying vec2 v; uniform sampler2D t; uniform float row,have; ${m9} void main(){ float back=(1.-v.y)*${d9}.; vec2 e=vec2(1./${u9}.,1./${f9}.); vec3 c=vec3(.006,.010,.007); if(back<have){ vec2 u=vec2(v.x,fract((row-back+.5)/${f9}.)); float a=texture2D(t,u).r*.6+(texture2D(t,u+vec2(e.x,0.)).r+texture2D(t,u-vec2(e.x,0.)).r)*.2; a=pow(a/(a+.36),1.55)*1.35; a*=.93+.07*step(.25,fract(back*.5)); c+=vec3(.82,.95,.76)*a; } c+=vec3(.5,.9,.5)*smoothstep(3.,0.,abs(back-min(have,1.)))*.6; gl_FragColor=vec4(c,1.); }`,v9=class{constructor(e){this.g=e,this.on=!1,this.k={},this.y=0,this.row=0,this.have=0;let t=(e,t)=>{let n=new Et({depthTest:!1,uniforms:t,vertexShader:h9,fragmentShader:e}),r=new Si;return r.add(new H(new wt(2,2),n)),[n,r]};this.ring=new ei(u9,f9,{type:tn,wrapT:ur,depthBuffer:!1}),[this.m,this.sc]=t(g9,{t:{value:null},row:{value:0},n:{value:0},T:{value:0},lps:{value:30},J:{value:Array.from({length:4},()=>new er)},S:{value:Array.from({length:8},()=>new I)}}),[this.m2,this.sc2]=t(_9,{t:{value:this.ring.texture},row:{value:0},have:{value:0}})}get side(){let e=this.g.f;return rp(tp(e,W)-e.hdg)<0?-1:1}stop(e){let t=this.g;if(this.on){for(let e of mf)this.finish(e);this.on=!1,t.pip=!1,t.focusOff(),t.f.ap&&(t.f.thr=1),t.audio.clunk(),e&&t.msg(e,5)}}toggle(){let e=this.g,t=e.f;if(this.on)return this.stop(`Radar off. Throttle up`);let n=t.ground||e.world.mode!==`high`||e.land.on?`Not here`:e.tank.on?`Not beside the tanker`:t.up?`No use up here. Come down first`:t.M>7?`Too fast for the radar. Air brake <kbd>B</kbd> down to Mach 7`:null;if(n)return e.msg(n,6),e.audio.deny();e.ab&&e.land.brakes(),e.view!==`cockpit`&&e.setView(`cockpit`),this.on=!0,this.cut=!1,this.y=0,this.row=0,this.have=0,this.q=0,this.sd=this.side,e.pip=!0,e.warp=1,e.audio.clunk(),e.lean2(),e.msg(`Radar on. Fly straight past the target`,7)}abeam(e){let t=this.g.f,n=G(t,e),r=Math.abs(rp(tp(t,e)-t.hdg));return n>18&&n<170&&r>.75&&r<2.4?n:0}score(e){let t=this.k[e.id];return t?Math.round(l9(28+47*Math.min(1,t.t/38)-Math.max(0,t.q-90)*.22,5,75)):0}finish(e){let t=this.k[e.id];if(!t||t.done||t.t<6)return;t.done=!0;let n=this.g;n.recon.shoot({T:e,score:this.score(e)})&&(n.audio.ping(),n.msg(`${e.en.split(`:`)[0]}: radar picture taken`,4)),mf.every(e=>n.recon.best[e.id])&&n.msg(`All five recorded. Radar off <kbd>Y</kbd> and break for home`,7)}update(e){let t=this.g,n=t.f;if(this.on){if(t.view!==`cockpit`)this.cut=!0;else if(this.cut)this.cut=!1,t.pip=!0,t.lean2();else if(!t.pip)return this.stop(`Radar off`);if(n.M>7.15)return this.stop(`Too fast. The radar has shut itself off`);if(t.world.mode!==`high`||t.land.on||t.dead||t.secret.lost)return this.stop();n.ap&&(n.thr=l9(n.thr+((n.M<6.3?1:l9(.5-(n.M-c9)*3,0,1))-n.thr)*Math.min(1,e*2),0,1)),this.y+=n.v*Math.cos(n.gam)*e/1e3,this.steady=Math.abs(n.roll)<.12;for(let t of mf){let n=this.abeam(t),r=this.k[t.id]??={t:0,q:0};r.done||(n&&this.steady?(r.q=r.t?r.q+(n-r.q)*e/(r.t+e):n,r.t+=e,r.t>=38&&this.finish(t)):!n&&r.t&&this.finish(t))}}}get heard(){if(!this.on)return null;let e=null,t=1e3;for(let n of _f)if(!n.ghost){let r=G(this.g.f,n);r<t&&(t=r,e=n)}return e}place(e,t,n,r){let i=this.g.f,a=sp(ep(i.lat,i.lon),i.alt/1e3,t.lat,t.lon);e.up.set(Math.sin(i.hdg),0,-Math.cos(i.hdg)),e.position.copy(a).add(new I(0,60,0)),e.lookAt(a),e.fov=2*Math.atan(n/120)*57.2958,e.aspect=r,e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}get mid(){let e=this.g.f,t=this.focus(),n=t&&rp(tp(e,t)-e.hdg),r=t?G(e,t)*Math.sin(n)*this.sd:0;return(!this.q||t&&Math.abs(r-this.q)>36&&Math.abs(n)>.6&&Math.abs(n)<2&&r>18)&&(this.q=l9(r>0?r:80,46,135)),np({lat:e.lat,lon:e.lon},e.hdg+this.sd*Math.PI/2,this.q)}beam(e){let t=this.g.f.hdg+this.sd*Math.PI/2,n=this.g.world.u.uBeam.value;e?n.set(-Math.sin(t),.42,Math.cos(t)).normalize():n.set(0,0,0)}focus(){let e=null,t=1e9;for(let n of mf){let r=G(this.g.f,n);!this.k[n.id]?.done&&r<t&&(t=r,e=n)}return e}live(e,t,n){let r=this.g,i=r.f,a=r.recon,o=a.cam,s=Math.min(d9/2,Math.floor(this.y/p9));if(this.y/p9>d9/2&&(this.y=s*p9),this.place(o,this.mid,56,u9/d9),this.view=o.projectionMatrix.clone().multiply(o.matrixWorldInverse),s>0){this.y-=s*p9,this.row+=s,this.have=Math.min(d9,this.have+s);let r=this.m.uniforms,c=e=>sp(ep(i.lat,i.lon),i.alt/1e3,e.lat,e.lon).applyMatrix4(this.view);e.getClearColor(new V),e.getClearAlpha();let l=[[xf,1.5],..._f.filter(e=>!e.ghost).map(e=>[e,2])].map(([e,t])=>[c(e),t,G(i,e)]).filter(([e,,t])=>t<260&&Math.abs(e.x)<1&&Math.abs(e.y)<1.1).slice(0,8);r.S.value.forEach((e,t)=>l[t]?e.set((l[t][0].x+1)/2,(l[t][0].y+1)/2,l[t][1]):e.set(0,0,0));let u=this.noise();r.J.value.forEach((e,t)=>u[t]?e.set(u[t].k,u[t].p,u[t].s,u[t].w):e.set(0,1,0,1)),this.beam(!0),t.prep(o,d9),e.autoClear=!1,e.setRenderTarget(a.feed),e.clear(),e.render(t.scene,o),this.beam(!1),r.t.value=a.feed.texture,r.row.value=this.row%(f9*64),r.n.value=s,r.T.value=n%3600,r.lps.value=Math.max(5,i.v/1e3/p9),e.setRenderTarget(this.ring),e.render(this.sc,a.oc)}this.m2.uniforms.row.value=this.row%f9,this.m2.uniforms.have.value=this.have,e.setRenderTarget(a.pip),e.render(this.sc2,a.oc),e.setRenderTarget(null),o.position.set(0,0,0)}noise(){let e=this.g.f,t=[];return this.loud=null,_f.forEach((n,r)=>{if(n.ghost)return;let i=G(e,n);if(i>900)return;let a=rp(tp(e,n)-e.hdg)*this.sd,o=Math.abs(a-Math.PI/2),s=Math.exp(-((o/.07)**2));s>.3&&(this.loud=n),t.push({k:Math.min(2.2,150/(i+60)*(.55+3*s)),p:118+r*23,s:(r%2?1:-1)*(2.3+r*.9),w:s>.3?2:6+r*.7})}),t.sort((e,t)=>t.k-e.k).slice(0,4)}hud(e,t){let n=this.g,r=n.f,i=`#8fe09a`,a=mf.some(e=>this.abeam(e)&&!this.k[e.id]?.done),o=this.focus(),s=mf.every(e=>n.recon.best[e.id]);t(s?`ALL RECORDED`:this.steady?a?`RECORDING`:o&&G(r,o)<18?`TOO CLOSE`:`WAITING FOR TARGET`:`HOLD STRAIGHT`,576,74,46,`center`,a&&this.steady||s?i:`#ffd36a`),t(n.alert.on?`WARNED`:`IDENT ${Math.floor(n.alert.level*100)}%`,1086,132,34,`right`,`#ff9a80`),this.loud&&t(`ENEMY RADAR ABEAM`,576,132,34,`center`,`#ff9a80`),mf.forEach((t,n)=>{let a=this.k[t.id],o=130+n*223,s=a?.done,c=a?Math.min(1,a.t/38):0;if(e.lineWidth=3,e.strokeStyle=`rgba(255,255,255,.7)`,e.strokeRect(o-60,722,120,14),e.fillStyle=`#fff`,e.fillRect(o-60,722,120*c,14),!this.view)return;let l=sp(ep(r.lat,r.lon),r.alt/1e3,t.lat,t.lon).applyMatrix4(this.view),u=-l.y*d9/2;Math.abs(l.x)<.97&&u>0&&u<Math.min(this.have,690)&&(e.strokeStyle=s?i:`#ff5a40`,e.lineWidth=4,e.strokeRect((l.x+1)*576-22,u-22,44,44))})}},y9=e({}),b9=e=>document.querySelector(e),x9=(e,t,n)=>new I(e,t,n),S9=(e,t,n)=>Math.max(t,Math.min(n,e)),C9=(e,t,n)=>(n=S9((n-e)/(t-e),0,1))*n*(3-2*n),w9=new URLSearchParams(location.search),T9=window.early??null,q=window.__game={phase:`title`,view:`cine`,showNear:!0,warp:1,t:0,now:()=>pf+q.f.time*1e3},E9=q.REV=!w9.has(`log`)&&!!document.createElement(`canvas`).getContext(`webgl2`)?.getExtension(`EXT_clip_control`),eS=q.renderer=new tf({canvas:b9(`#gl`),antialias:!1,alpha:!1,logarithmicDepthBuffer:!E9,reversedDepthBuffer:E9,powerPreference:`high-performance`,preserveDrawingBuffer:w9.has(`dbg`)});eS.shadowMap.enabled=!0,eS.shadowMap.type=1,eS.info.autoReset=!1,E9&&function(){let e=oo.depth,t=(t,n,r)=>{if(!e[t].includes(n))throw Error(`shadow depth: `+n);e[t]=e[t].replace(n,r)},n=e=>`
#ifdef USE_REVERSED_DEPTH_BUFFER
${e}
#endif
`;t(`vertexShader`,`varying vec2 vHighPrecisionZW;`,`varying vec2 vHighPrecisionZW;`+n(`varying float vFar,vCone;`)),t(`vertexShader`,`vHighPrecisionZW = gl_Position.zw;`,`vHighPrecisionZW = gl_Position.zw;`+n(`vCone=projectionMatrix[2][3]==-1.?1.:0.; vFar=projectionMatrix[3][2]/projectionMatrix[2][2];`)),t(`fragmentShader`,`varying vec2 vHighPrecisionZW;`,`varying vec2 vHighPrecisionZW;`+n(`varying float vFar,vCone;`)),t(`fragmentShader`,`#include <logdepthbuf_fragment>`,`#include <logdepthbuf_fragment>`+n(`gl_FragDepth=vCone>.5?1.-log2(1.+vHighPrecisionZW.y)/log2(1.+vFar):gl_FragCoord.z;`))}(),function(e,t=()=>[]){let n=e.shadowMap,r=n.render,i=e.getContext(),a=new WeakMap,o=[],s=[],c=0;n.saved={kept:0,part:0,full:0};let l=(e,t)=>{let n=e.geometry,r=e.material;if(t1=7,n1(n.id),n1(n.attributes.position.version),n1(n.index?n.index.version:-1),n1(n.drawRange.start),n1(Math.min(1e9,n.drawRange.count)),e.isInstancedMesh&&(n1(e.instanceMatrix.version),n1(e.count)),e.morphTargetInfluences)for(let t of e.morphTargetInfluences)n1(t);for(let e of Array.isArray(r)?r:[r])n1(e.id),n1(+!!e.visible),n1(e.side),n1(e.alphaTest);if(e.customDepthMaterial)for(let e of t)n1(Math.round(e*5e3));return t1},u=(e,t)=>{if(!e.visible)return;e.castShadow&&(e.isMesh||e.isLine||e.isPoints)&&e.layers.test(t)&&o.push(e);let n=e.children;for(let e=0;e<n.length;e++)u(n[e],t)},d=(t,i,a,o,s)=>{for(let e of i)e.castShadow=!1;let c=e.clear;s||(e.clear=()=>{});try{r.call(n,[a],{visible:!0,layers:{test:()=>!1},children:t,traverse(){}},o)}finally{s||(e.clear=c);for(let e of i)e.castShadow=!0}},f=(t,n)=>{let r=e.getRenderTarget(),a=e.getActiveCubeFace(),o=e.getActiveMipmapLevel(),s=t=>e.properties.get(t).__webglFramebuffer;e.state.setScissorTest(!1),e.state.bindFramebuffer(i.READ_FRAMEBUFFER,s(t)),e.state.bindFramebuffer(i.DRAW_FRAMEBUFFER,s(n)),i.blitFramebuffer(0,0,t.width,t.height,0,0,n.width,n.height,i.DEPTH_BUFFER_BIT,i.NEAREST),e.state.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.state.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),e.setRenderTarget(r,a,o)},p=t=>{let n=t.depthTexture,r=new ei(t.width,t.height,{depthTexture:new vr(t.width,t.height,n.type)});return r.depthTexture.format=n.format,r.depthTexture.compareFunction=n.compareFunction,e.initRenderTarget(r),r},m=(e,t,i)=>{let u=e.shadow,h=a.get(e);if(!u.map||e.isPointLight||u.getViewportCount()!==1||u.map.width!==u.mapSize.x)return a.delete(e),r.call(n,[e],m.scene,t);if(!(e.intensity*Math.max(e.color.r,e.color.g,e.color.b)>0)){h&&(h.ok=!1);return}h||a.set(e,h={at:new Map,ok:!1,whole:!1,keep:null,P:new ii}),e.isSpotLight&&e.parent&&u.camera.up.setFromMatrixColumn(e.parent.matrixWorld,1).normalize(),u.updateMatrices(e,t);let g=u.camera,_=g.matrixWorldInverse,v=g.projectionMatrix.elements,y=u.getFrustum(0),b=2/(v[0]*u.mapSize.x),x=[],S=[],C=h.ok;h.P.equals(g.projectionMatrix)||(h.P.copy(g.projectionMatrix),C=!1);let w=b*.1,T=0,E=0,D=!0;s.length=0;for(let e of o){if(e.frustumCulled&&!e.intersectsFrustum(y))continue;let t=T_.multiplyMatrices(_,e.matrixWorld).elements,n=l(e,i),r=h.at.get(e);if(!r){h.at.set(e,r={m:new Float64Array(12),now:new Float64Array(12),id:n,hot:2,seen:0,d:0});for(let e=0,n=0;e<4;e++)for(let i=0;i<3;i++)r.m[n++]=t[e*4+i]}let a=r.now,o=e.isInstancedMesh?e.boundingSphere:e.geometry.boundingSphere,u=o?o.radius+o.center.length():1e3;for(let e=0,n=0;e<4;e++)for(let r=0;r<3;r++)a[n++]=t[e*4+r];let d=g.isPerspectiveCamera?Math.max(g.near,-t[14]-u*Math.hypot(t[0],t[1],t[2])):1,f=0;for(let e=0;e<9;e++)f=Math.max(f,Math.abs(a[e]-r.m[e]));r.d=(Math.hypot(a[9]-r.m[9],a[10]-r.m[10],a[11]-r.m[11])+1.8*f*u)/d,r.turn=n!==r.id||!!e.isSkinnedMesh,r.id=n,r.seen=c,s.push(e,r),r.turn||(T++,r.d>w*.06&&E++,!r.hot&&r.d>w*12&&(D=!1))}let O=D&&E>T*.4,k=!1;if(O){for(let e=1;e<s.length;e+=2)if(!s[e].hot&&s[e].d>w){k=!0;break}}for(let e=0;e<s.length;e+=2){let t=s[e],n=s[e+1];n.turn||n.d>(O?w*12:w)?(n.hot||(C=!1),n.hot=w_,n.m.set(n.now)):n.hot&&!--n.hot&&(C=!1),(n.hot?S:x).push(t)}k&&(C=!1);for(let[e,t]of h.at)t.seen!==c&&(t.hot||(C=!1),h.at.delete(e));if(!x.length)return h.ok=h.whole=!1,n.saved.full++,d(S,[],e,t,!0);if(n.watch?.(e,x,S,C,O,h),!C){for(let e of h.at.values())e.m.set(e.now);d(x,S,e,t,!0),h.whole=!0,h.ok=!0,h.fresh=!1,n.saved.full++}S.length?(h.keep&&h.keep.width===u.map.width||(h.keep?.dispose(),h.keep=p(u.map),h.fresh=!1),h.fresh?h.whole||f(h.keep,u.map):(f(u.map,h.keep),h.fresh=!0),C&&n.saved.part++,h.whole=!1,d(S,x,e,t,!1)):(h.whole||(f(h.keep,u.map),h.whole=!0),C&&n.saved.kept++)};n.render=function(e,i,a){if(n.keep===!1)return r.call(n,e,i,a);if(!n.enabled||!n.autoUpdate&&!n.needsUpdate||!e.length)return;c++,o.length=0,u(i,a.layers),m.scene=i;let l=t();for(let t of e)m(t,a,l);n.needsUpdate=!1,o.length=s.length=0}}(eS,()=>X?X.uCfg.value:[]),q.near=new Si,q.cam=new bn(60,1,.05,3e4),q.near.add(q.cam);var tS=q.world=new yh(eS);tS.u.uFog.value.copy(ia);var nS=q.post=function(e){let t=new ei(4,4,{type:tn,samples:4,depthTexture:new vr(4,4,e.REV?ct:at)}),n=new w1(e),r=new v1(e.renderer,t);r.addPass(new T1(e,n)),r.addPass(n);let i=new b1(new yt(256,256),.55,.75,.85);r.addPass(i);{let e=i.materialHighPassFilter,t=`0.0, 65504.0`;e.fragmentShader.includes(t)||console.warn(`bloom: cap not applied`),e.fragmentShader=e.fragmentShader.replace(t,`0.0, 100.0`)}let a=new h1(E1);r.addPass(a);for(let e of[a.material,i.materialHighPassFilter,i.compositeMaterial,i.blendMaterial,...i.separableBlurMaterials])e&&(e.depthTest=e.depthWrite=!1);return{composer:r,ao:n,bloom:i,u:a.uniforms}}(q);q.audio=T9?.audio??new ua;var J=q.f=new C_,rS=q.fx=new n4(q);q.msg=(e,t)=>rC(e,t),q.nearBase=()=>G(J,df)<900;var iS=q.sam=new u4(q),aS=q.jets=new _m(q),oS=q.tank=new n3(q),sS=q.cold=new o3(q),cS=q.land=new u6(q),Y=q.secret=new o8(q),lS=q.scout=new e5(q),uS=q.ships=new _5(q),dS=q.harm=new l1(q),fS=q.alert=new n2(q),pS=q.sar=new v9(q),mS=q.flak=new ng(q);J.relief=(e,t)=>Ch.at(e,t);var hS,X,gS,Z,_S,vS,yS,bS,xS,Q=q.recon=new S2(q),$=q.nav=new h2(q),SS=null;function CS(e){q.guide=e!==`sim`,document.body.classList.toggle(`sim`,!q.guide),te.on!==!q.guide&&(te.on=!q.guide,E());try{localStorage.setItem(`mode`,q.guide?`guide`:`sim`)}catch{}}q.setMode=CS,CS(T9?.mode??w9.get(`mode`)??(()=>{try{return localStorage.getItem(`mode`)}catch{return null}})()??`guide`);var wS=q.loadout=new y7(q,T9?.kit??w9.get(`k`));q.planned=!!T9;function TS(e){q.high=J.hi=hf.hi=e,q.cockpit?.range(e),$.base&&($.bake(),$.dirty())}q.setProfile=TS;var ES;function eC(){if(oS.fed||oS.done||J.mode||J.back||q.phase===`egress`)return rC(J.hi?`The tanks are full of boron. To change, dump it <kbd>L</kbd>`:`The tanks are full of hydrogen. To change, dump it <kbd>L</kbd>`,5),q.audio.deny();TS(!J.hi),q.audio.play(`toggle`,{g:.5,rate:.8}),rC(J.hi?`Boron, for high. Mach 20 at 68 km. Soft photos, no missiles, fighters on the turn home`:`Hydrogen, for low. Mach 10 at 35 km. Sharp photos, missiles`,6)}var tC=0,nC=0,rC=(e,t=4)=>{q.guide&&(b9(`#msg`).innerHTML=e,b9(`#msg`).style.opacity=1,q.msgS=e,tC=q.t+t)},iC=(e,t,n=5)=>{q.guide&&(b9(`#sub`).textContent=t,b9(`#sub`).style.opacity=1,nC=q.t+n)},aC=/^(frag|heat|sd\d)$/;q.digits=e=>iC(``,e,1.8);var oC={pa1:[``,`Attention. Object 217. All personnel clear the stand.`,7],pa2:[``,`Crew to the cockpit.`,4],pa3:[``,`Attention. Satellite in eleven minutes. Cover the object. All lights out. Silence.`,8],pa4:[``,`All clear. Carry on.`,4],c1:[``,`Battery.`,3],c2:[``,`We have power. Gyros.`,4],c3:[``,`Oxygen.`,3],c4:[``,`Fuel pump.`,3],c5:[``,`Cool the lines.`,4],c6:[``,`Lines are cold. Stand clear. Number one.`,5],c7:[``,`One is steady. Number two.`,4],c8:[``,`Generators.`,3],c9:[``,`Stick, all the way round.`,4],c10:[``,`Free. We were never here.`,4.5],t1:[``,`217. Beryoza. I see you.`,4],t2:[``,`The hose is out.`,3.5],t3:[``,`Contact.`,2.5],t4:[``,`217. Full. Open the packet.`,5],t5:[``,`Break off. Again.`,3.5],t6:[``,`Which fuel?`,2.5],clear:[``,`217. The runway is yours.`,4.5],airborne:[``,`217. Gear.`,3],ram:[``,`Second stage.`,3],scram:[``,`Third stage.`,3],mach10:[``,`217. We are losing you. From here on, silence.`,6],norad:[``,`Radar.`,3],lock:[``,`They have a lock. Leave the circle.`,4.5],sam1:[``,`Launch. Low right. Hold your speed.`,5],sam3:[``,`Launch. Turn.`,3.5],sam2:[``,`It is falling behind.`,3.5],heat:[``,`Skin temperature. Slow down.`,4],sd1:[``,`Attention. The aircraft is lost. Break the seal. Lift the red guard. Throw the switch.`,8.5],sd2:[``,`I repeat. The seal. The guard. The switch. The aircraft must not be found.`,8.5],sd3:[``,`I repeat. The seal. The guard. The switch. Thank you for your service.`,9],home:[``,`217. This is Pier. I see you.`,5],l1:[``,`217. Pier. Three six. Ice on the strip. Come in.`,6],l2:[``,`Chute.`,2],l3:[``,`Do not touch the skin. Give me the film. Go and sleep.`,6],l5:[``,`217. Again.`,3.5],fail:[``,`217. Respond. 217.`,6]},sC=q.say=(e,t)=>{(!Y.deaf||aC.test(e))&&(Y.hush(),q.audio.voice(e),iC(...oC[e]),t&&(nC=1e9))};q.hush=()=>{try{q.audio.chief?.stop()}catch{}nC=tC=0,b9(`#keys`).style.opacity=0};var cC=new Set,lC=e=>!cC.has(e)&&cC.add(e),uC=e=>document.body.classList.toggle(`cine`,e),dC=(e,t=1.2)=>{let n=b9(`#fade`);n.style.transitionDuration=t+`s`,n.style.opacity=e},fC=(e,t=7)=>{q.guide&&(b9(`#keys`).innerHTML=e.split(` `).map(e=>`<kbd>${e}</kbd>`).join(``),b9(`#keys`).style.opacity=1,q.capS=b9(`#keys`).innerHTML+` `+({"W A S D":`stick`,"A D":`steer`,S:`pull up`,"W A S D R F":`stick and throttle`}[e]??``),q.capT=q.t+t)};q.caps=fC,q.fade=dC,q.clear=()=>{q.phase=`takeoff`,J.brake=!0,sC(`clear`)},b9(`#ask`).onclick=b9(`#help`).onclick=e=>{e.currentTarget.blur?.(),bw(`KeyK`)},q.controls=[[`W / S`,`nose down / nose up`],[`A / D`,`roll; steer on the ground`],[`R / F`,`throttle up / down`],[`Mouse`,`click or drag any cockpit control`],[`Drag`,`look around`],[`Scroll`,`zoom`],[`Tab`,`main screen: camera, systems, map`],[`I`,`next start-up switch. Enter: all of them`],[`B`,`air brake; on the ground, wheel brakes`],[`T`,`braking parachute; again to drop it`],[`G`,`landing gear`],[`E`,`next engine; after a flameout, relight`],[`U`,`tanker fuel: up for high, down for low`],[`Y`,`equipment: drop the decoy, radar on, thrusters on, coolant on, armour: down low or back up, or bank for the long lens`],[`H`,`autopilot`],[`M`,`plan the route on the main screen`],[`K`,`this list`],[`C`,`camera on or off`],[`Z`,`lean in to the camera screen`],[`1 to 5`,`camera: turn to a target. Out of reach: the autopilot flies back to it`],[`Scroll`,`camera, leaning in: zoom. Drag the small stick to aim`],[`Q / E`,`camera: stop the picture drifting`],[`Space`,`camera: shoot`],[`I`,`long lens: infrared`],[`0`,`right screen: radar or satellites`],[`V`,`cockpit or outside view`],[`X`,`flyby from the ground; at the tanker, the operator's window`],[`N`,`skip the refuelling`],[`Q`,`jam the radar that sees you, once it is located`],[`Missiles`,`keep your speed, turn hard, leave the radar circle`],[`< / >`,`time compression`],[`O`,`open the sealed packet`],[`J`,`break off for home`],[`L`,`dump fuel, below Mach 3`],[`P`,`pause`]],q.checklist=[[`Start-up`,`battery, gyros, oxygen, fuel pump`],[``,`hydrogen lines: wait until they are cold`],[``,`start engine 1. When it is steady, engine 2`],[``,`generators on. Move the stick all the way round`],[`Take-off`,`release the brake, throttle fully forward`],[``,`lift the nose at 330 km/h`],[``,`gear up, then autopilot on`],[`Tanker`,`close at under 2 m/s until the basket takes the probe`],[``,`choose the fuel first: lever up for high, down for low`],[`Packet`,`open it when the tanks are full`],[`Climb`,`ramjet at Mach 2.7`],[``,`scramjet at Mach 5.35`],[``,`cruise at Mach 10 and 35 km. Skin below 2500 °C`],[`Route`,`plot it on the chart, around the radar circles`],[``,`if a missile is fired: keep speed, turn hard, leave the circle`],[``,`dotted circle: a suspected radar. Fly into it: 45 seconds in its beam locate it`],[``,`then jam it: blind for 90 seconds, once every 2.5 minutes`],[`Target`,`camera on within 420 km`],[``,`pick a target, stop the drift, zoom in, shoot`],[``,`five targets, 24 frames`],[`Home`,`break for the landing strip`],[``,`high: fly on past the fighters before you turn`],[``,`air brake out if you are too fast`],[`Landing`,`gear down. Keep both bars on the ring`],[``,`dump the fuel you no longer need`],[``,`315 km/h. Ease the nose up below 20 m`],[``,`on the ground: chute, then brakes. Hold them if the runway runs short`]];var pC=()=>b9(`#help table`).innerHTML=q.controls.map(([e,t])=>`<tr><td><kbd>${T(e).replace(`<`,`&lt;`).replace(`>`,`&gt;`)}</kbd></td><td>${T(t)}</td></tr>`).join(``),mC={},hC={dx:0,dy:0},gC={x:0,y:0},_C={a:.75,e:.16,d:46},vC=!1,yC={x:-17,z:-15.5,yaw:-2.16,pitch:.02,bob:0,vx:0,vz:0};addEventListener(`keydown`,e=>{[`Space`,`ArrowUp`,`ArrowDown`,`Tab`].includes(e.code)&&e.preventDefault(),e.metaKey||e.ctrlKey||e.repeat||(q.demo?.taken(e.code),mC[e.code]=1,bw(e.code))}),addEventListener(`keyup`,e=>mC[e.code]=0),addEventListener(`blur`,()=>{for(let e in mC)mC[e]=0});var bC=b9(`#gl`);bC.addEventListener(`pointerdown`,e=>{if(q.view===`cockpit`&&sw()){if(Y.page)return Y.next();let t=CC(e);t&&q.demo?.taken(t.id);let n=e.ctrlKey?2:e.button;if(t){t.id===`map`?n===2?$.undo():n||(SS.down(t.uv),q.grab=`map`):t.id===`aim`?q.grab=`aim`:t.id.startsWith(`bd:`)?(q.down=t.id,hw(t.id.slice(3))):t.id!==`board`&&tw(t.id,n);return}if(q.focus&&!ow.on)return}if(vC=!0,q.phase===`walk`&&document.pointerLockElement!==bC)try{bC.requestPointerLock()?.catch?.(()=>{})}catch{}}),addEventListener(`pointerup`,()=>{q.grab===`map`&&SS.up(),vC=!1,q.grab=q.down=null}),bC.addEventListener(`contextmenu`,e=>e.preventDefault());var xC=new rr,SC=(e,t)=>(xC.setFromCamera(new yt(e.clientX/aD*2-1,1-e.clientY/oD*2),q.cam),xC.intersectObjects(t,!1)),CC=e=>{let t=SC(e,SS.hits.concat(Z.hits)).find(e=>{let t=e.object.userData;return!t.off&&(sS.on||!a3.includes(t.id))&&(!wC.includes(t.id)||q.pip&&!fw()||(q.page===2||fw())&&(t.id===`zin`||t.id===`zout`))});return t?t.object===SS.map?SS.pick(t.uv):{id:t.object.userData.id,uv:t.uv}:null},wC=[`t0`,`t1`,`t2`,`t3`,`t4`,`zin`,`zout`,`shoot`,`vq`,`ve`,`aim`],TC={p0:`Camera <kbd>Tab</kbd>`,p1:`Systems <kbd>Tab</kbd>`,p2:`Map <kbd>Tab</kbd>`,aim:`Drag to aim the camera`,shoot:`Shutter <kbd>Space</kbd>`,zin:`Zoom in`,zout:`Zoom out`,vq:`Film slower <kbd>Q</kbd>`,ve:`Film faster <kbd>E</kbd>`,thr:`Throttle <kbd>R</kbd><kbd>F</kbd>`,start:`Start-up <kbd>I</kbd>`,brake:`Brakes <kbd>B</kbd>`,chute:`Brake chute <kbd>T</kbd>`,gear:`Landing gear <kbd>G</kbd>`,cycle:`Next engine <kbd>E</kbd>`,prof:`Fuel for high or low <kbd>U</kbd>`,ap:`Autopilot <kbd>H</kbd>`,chart:`Plan the route <kbd>M</kbd>`,cam:`Recon camera <kbd>C</kbd>`,satp:`Radar or satellites <kbd>0</kbd>`,packet:`Sealed packet <kbd>O</kbd>`,sd:`217-0`},EC={bat:`Click the switch: battery`,inv:`Click the switch: gyros`,oxy:`Click the switch: oxygen`,pump:`Click the switch: fuel pump`,chill:`Click the switch: hydrogen`,gen:`Click the switch: generators`,start:`Press start <kbd>I</kbd>`,stick:`Stick all the way round <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>`,thr:`Throttle forward <kbd>R</kbd>`,brake:`Release the brake <kbd>B</kbd>`,gear:`Gear up <kbd>G</kbd>`,ap:`Autopilot on <kbd>H</kbd>`,cycle:`Light the next engine <kbd>E</kbd>`,chart:`Plan the route <kbd>M</kbd>`,packet:`Open the packet on your knee <kbd>O</kbd>`,sd:`Red guard <kbd>Backspace</kbd>`,cam:`Camera on <kbd>C</kbd>`,time:`Speed up time <kbd>></kbd>`},ew=q.hand=(e,t,n,r)=>{q.view===`cockpit`&&!(q.focus===`sight`&&wC.includes(e))?Z.hand(e,t,n,r):t()};function tw(e,t=0){e===`brake`&&(q.down=e),e===`thr`?(q.down=e,q.grab=`thr`):(wC.includes(e)&&(q.down=e),ew(e,()=>rw(e,t)))}q.page=0;var nw=q.setPage=e=>{if(fw()&&pw(!1),e&&uw()){if(pS.on)return q.audio.deny();bw(`KeyC`)}q.page=e,q.audio.click(),Z.page(e)};function rw(e,t){if(/^p\d$/.test(e))return nw(+e[1]);if((q.page===2&&!q.pip||fw())&&(e===`zin`||e===`zout`))return SE.zoom(e===`zin`?.25:-.25),q.audio.click();if(e===`packet`)return Y.open();if(e===`sd`)return Y.touch();if(e===`prof`)return eC();if(e===`satp`)return uE();if(e===`cycle`)return iw();if(a3.includes(e))return sS.use(e);if(wC.includes(e))return e[0]===`t`?xE(+e[1]):e===`shoot`?gw():(e[0]===`z`&&Q.zoom(e===`zin`?-.12:.12),e!==`aim`&&q.audio.click());xw(e===`chute`?`KeyT`:{start:`KeyI`,brake:`KeyB`,gear:`KeyG`,ap:`KeyH`,chart:`KeyM`,cam:`KeyC`}[e])}function iw(){if(rS.ign)return;if(J.out)return dS.relight();if(J.mode===1&&J.M>=5.35&&!J.ground)return rS.ignite();let e=J.shift();e===`ok`?(sC(`ram`),q.audio.jolt(.9),q.shake=1.6,q.flash=.1,rS.hit(.45)):e===`early`&&J.run&&!J.ground?dS.flameout(J.mode?`Too slow for the scramjet.`:`Too slow for the ramjet.`):q.audio.deny()}function aw(){let e=G(J,W),t=Object.keys(Q.best).length===mf.length||!Q.left;if(q.phase===`cockpit`)return sS.need;if(oS.on)return oS.need;if(cS.on)return cS.need;if(Y.lost)return`sd`;if(Y.page)return null;if(J.out&&J.lights)return`cycle`;if(q.phase===`takeoff`)return J.thr<.85?`thr`:J.brake?`brake`:null;if(q.phase===`climb`&&J.alt>40)return J.gear>.5?`gear`:J.ap?null:`ap`;if(q.phase===`cruise`){if(J.M>[2.75,5.4,99][J.mode]&&!rS.ign)return`cycle`;if(!Y.opened)return Y.mayOpen()?`packet`:J.ap?null:`ap`;if(bE.on&&!uw())return J.ap?bE.left<130?`cam`:q.warp<2&&Sw()>1?`time`:null:`ap`;let n=$.cityIdx()>=0;if(!n&&!$.idx||t||$.idx&&!n&&e>420)return`chart`;if(e<420&&!uw())return`cam`;if(!J.ap)return`ap`}return q.warp<2&&J.ap&&!uw()&&[`cruise`,`egress`].includes(q.phase)&&Sw()>4?`time`:null}addEventListener(`pointermove`,e=>{if(q.grab===`thr`){J.run&&(J.thr=S9(J.thr-e.movementY*.0042,0,1));return}if(q.grab===`map`){let t=SC(e,[SS.map])[0];t&&SS.move(t.uv);return}if(q.grab===`aim`){hC.dx+=S9(e.movementX,-120,120),hC.dy+=S9(e.movementY,-120,120),q.ax=S9((q.ax||0)+e.movementX*.02,-.5,.5),q.ay=S9((q.ay||0)+e.movementY*.02,-.5,.5);return}if(!vC&&q.view===`cockpit`&&sw()?(q.hover=CC(e)?.id,bC.style.cursor=q.hover?q.hover===`thr`?`ns-resize`:q.hover===`map`||q.hover===`aim`?`crosshair`:q.hover===`board`?``:`pointer`:q.focus?``:`grab`):bC.style.cursor=``,document.pointerLockElement!==bC&&!vC)return;let t=S9(e.movementX,-120,120),n=S9(e.movementY,-120,120);if(q.view===`cockpit`&&q.phase!==`walk`&&(t/=ow.k,n/=ow.k,q.focus))return ow.drag(t*.003,n*.003);q.phase===`walk`&&Y.glass?.busy||(q.phase===`walk`?(yC.yaw-=t*.0023,yC.pitch=S9(yC.pitch-n*.0023,-1.2,1.2)):q.view===`cockpit`?(gC.x=S9(gC.x-t*.003,-1.8,1.8),gC.y=S9(gC.y-n*.003,-1,.8)):(_C.a-=t*.005,_C.e=S9(_C.e+n*.004,-.5,1.4)))});var ow=q.lens=new xm(q);addEventListener(`wheel`,e=>{let t=S9(e.deltaY*(e.deltaMode?30:1)*(e.ctrlKey?5:1),-240,240);e.ctrlKey&&(sw()||q.phase===`walk`)&&e.preventDefault();let n=q.view===`cockpit`&&sw()?CC(e)?.id:null;if(n===`map`){let n=SC(e,[SS.map])[0];if(n)return SS.zoom(n.uv,Math.exp(-t*.0022))}q.view===`cockpit`&&n===`thr`&&!ow.on?J.run&&(J.thr=S9(J.thr-e.deltaY*8e-4,0,1)):q.view===`cockpit`?uw()&&(q.focus===`sight`||n===`zin`||n===`zout`)?Q.zoom(e.deltaY*.0012):sw()&&ow.scroll(t*.002,e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2):_C.d=S9(_C.d*Math.exp(e.deltaY*.001),26,160)},{passive:!1});var sw=()=>[`cockpit`,`takeoff`,`climb`,`cruise`,`egress`,`land`].includes(q.phase),cw=[1,2,4,8,16,32,60];function lw(e){document.pointerLockElement&&document.exitPointerLock(),q.view=e,q.showNear=!0,gC={x:0,y:0},ow.off(),e!==`cockpit`&&(dw(null),q.lean=0,q.pip=!1)}var uw=()=>!!q.pip,dw=e=>{e!==q.focus&&ow.off(),q.focus===`board`&&e!==`board`&&(SS.grab=null,$.up()),q.focus=e,q.grab=null,e&&(q.leanTo=e)},fw=()=>q.focus===`board`;function pw(e,t){e?(q.view!==`cockpit`&&lw(`cockpit`),$.sheet=t??($.sheet>1?0:$.sheet),$.dirty(),fw()||q.audio.paper(),dw(`board`)):fw()&&(dw(null),q.audio.paper())}var mw=()=>$.locked||$.cityIdx()>=0;function hw(e){if(!Y.opened&&(e===`1`||e===`direct`))return q.audio.deny();if(e.length===1)return $.sheet=+e,$.dirty(),q.audio.paper();if(e===`fly`&&!mw())return q.audio.deny();q.audio.click(),e===`stow`&&pw(!1),e===`undo`&&$.undo(),e===`direct`&&!$.locked&&($.route=$.route.slice(0,$.idx),$.route.push({...$.over}),$.sheet=0,$.dirty()),e===`fly`&&(bE.clear(),J.ground||(J.ap=!0),pw(!1)),e===`home`&&_w()&&(pw(!1),vw())}function gw(){let e=Q.shoot();e&&(q.audio.shutter(),Q.scan&&lS.photo(Q.aim,e),q.shotT=performance.now(),Object.keys(Q.best).length===mf.length&&lC(`allshot`)?rC(`All five on film. Break for home on the chart <kbd>M</kbd>`,7):!Q.left&&lC(`nofilm`)&&rC(`Film finished. Break for home on the chart <kbd>M</kbd>`,7))}q.away=()=>!J.ground&&G(J,df)>120;var _w=()=>q.phase===`cruise`&&G(J,W)<2500&&(Q.photos.length||$.idx);function vw(){q.phase=`egress`,bE.clear(),J.ap=!0,$.route=$.route.slice(0,$.idx),J.up?(J.dive=!0,J.boost=2,J.thr=0,rC(`Braking turn, down to Mach 10`,7)):(J.back=!0,$.route.push({lat:46.2,lon:-128.5})),$.route.push({...ff}),$.dirty(),$.locked=!0,q.pip=!1,dw(null),q.egressAt=J.flown}var yw=e=>e===`KeyI`?sS.need!==`stick`&&sS.need:e===`KeyB`?`brake`:e===`KeyG`?!J.ground&&`gear`:e===`KeyT`?cS.on&&`chute`:e===`KeyH`?!J.ground&&`ap`:e===`KeyE`?!uw()&&!J.form&&`cycle`:e===`KeyU`?`prof`:e===`Digit0`?`satp`:e===`KeyC`?`cam`:e===`KeyO`?!Y.page&&`packet`:e===`Backspace`?Y.lost&&`sd`:e===`KeyM`?!fw()&&`chart`:uw()&&e===`Space`?`shoot`:uw()&&/^Digit[1-5]$/.test(e)?`t`+(e[5]-1):null;function bw(e){let t=!q.paused&&sw()&&q.view===`cockpit`&&!fw()&&yw(e);t?ew(t,()=>xw(e)):xw(e)}function xw(e){if(mD?.on)return mD.key(e);if(e===`KeyK`||e===`Slash`){if(q.view===`cockpit`&&sw())return fw()&&$.sheet===3?pw(!1):pw(!0,3);let e=b9(`#help`);pC(),e.style.display=e.style.display===`flex`?`none`:`flex`}else if(e===`KeyP`)q.paused=!q.paused,rC(q.paused?`<kbd>P</kbd>`:``,q.paused?1e9:0);else{if(q.seq&&[`Enter`,`Space`,`Escape`].includes(e))return eT();if(q.phase===`walk`&&e===`Enter`&&Y.sat)return Y.skip();if(Y.page&&[`KeyO`,`Enter`,`Escape`,`Space`].includes(e))return Y.next();if(e===`KeyO`&&sw()&&q.view===`cockpit`)return Y.open();if(e===`Backspace`)return Y.lost&&Y.touch();if(q.phase===`cockpit`&&e===`Enter`)sS.hurry();else if(sw()){if(e===`KeyN`&&cS.on)return cS.finish(!0);if(e===`KeyT`)return cS.pull();if(e===`KeyB`&&!J.ground)return cS.brakes();if(e===`KeyN`)return oS.on?oS.skip():!oS.done&&tS.mode===`high`&&J.mode===0?(oS.begin(),oS.skip()):void 0;if(e===`KeyM`)return pw(!fw());if(e===`Escape`)pw(!1),dw(null);else{if(e===`KeyQ`&&!uw())return lS.jam();if(e===`KeyV`)return lw(q.view===`cockpit`?`chase`:`cockpit`);if(e===`KeyX`&&q.view===`oper`)return lw(`cockpit`);if(e===`KeyX`&&oS.on&&oS.range<400)return lw(`oper`);if(e===`KeyX`)return rS.flyby();if(e===`Tab`&&q.view===`cockpit`&&sw())return nw(((q.page||0)+1)%3);if(e===`KeyI`&&uw()&&Q.long&&!pS.on)return Q.ir=!Q.ir,Q.defocus=Math.max(Q.defocus,.5),q.audio.clunk(),q.msg(Q.ir?`Infrared. Hot is white`:`Ordinary film`,5);if(e===`KeyI`&&sS.use(sS.need===`stick`?``:sS.need),e===`KeyB`&&J.ground&&(J.brake=!J.brake,q.audio.clunk(),J.brake||(q.shake=Math.max(q.shake||0,J.thr))),e===`KeyG`&&!J.ground&&(J.gear=J.gear>.5?0:1,q.audio.clunk()),e!==`KeyE`||uw()&&!J.out||J.form||iw(),e===`KeyU`&&sw()&&eC(),e===`Digit0`&&sw()&&uE(),e===`KeyL`&&ES.toggle(),e===`KeyY`)return hS.use();if(e===`KeyH`&&!J.ground&&(J.ap=!J.ap,q.audio.click(),J.gamCmd=J.gam,J.ap||(q.warp=1)),e===`KeyC`){if(pS.on)return pS.toggle();if(tS.mode!==`high`||oS.on||cS.on)return q.audio.deny();q.audio.clunk(),uw()?(q.pip=!1,dw(null)):(q.view!==`cockpit`&&lw(`cockpit`),q.page=0,Z.page(0),q.pip=!0,q.warp=1,Q.aim||Q.update(0,q.t,{dx:0,dy:0,vh:0}),Q.auto(),bE.on&&Q.slew(bE.goal),bE.next=0,dw(`sight`))}else{if(e===`KeyZ`&&uw())return q.audio.click(),dw(q.focus===`sight`?null:`sight`);if(e===`KeyJ`&&q.phase===`cruise`&&_w()&&vw(),uw()&&!pS.on){e===`Space`&&gw();let t=`Digit1 Digit2 Digit3 Digit4 Digit5`.split(` `).indexOf(e);t>=0&&xE(t)}if(e===`Period`||e===`Comma`){let t=cw.indexOf(q.warp);if(e===`Period`&&!J.ap)return q.audio.deny();q.warp=cw[S9(t+(e===`Period`?1:-1),0,6)],q.audio.tick(t),q.warp>Sw()&&(q.warp=Sw())}}}}}}function Sw(){if(cS.on||cS.going||Y.page||Y.lost)return 1;if(q.ab)return 4;if(rS.hold||J.form)return 1;if(oS.on||iS.on)return 4;let e=G(J,W);if(J.sprint&&J.M<5)return mS.near||e<60?1:4;if(tS.mode!==`high`)return 2;let t=J.boost!==1&&J.M>(J.up?12:9.3)&&q.demo?.rush();if(t)return t;if(J.up){if(J.dive)return 8;if(J.boost===1)return 16;if($.cityIdx()>=0)return e>2600?60:e>1100?16:e>420?4:1}if(q.phase===`egress`)return 60;if(J.M<9.3)return 16;if(bE.on){let e=bE.left;return e>900?60:e>350?16:e>130?4:1}return $.cityIdx()>=0?e>1700?60:e>650?16:e>260?4:1:e<260?1:60}var Cw=()=>Math.hypot(yC.x+5.2,yC.z+12)<3.2,ww=(e,t)=>{q.cam.position.copy(e),q.cam.up.set(0,1,0),q.cam.lookAt(t)};function Tw(e,t){q.seq={shots:e,i:-1,t:0,done:t},Ew()}function Ew(){let e=q.seq;e.i++,e.t=0,e.skip||e.i>=e.shots.length?(q.seq=null,e.done(!!e.skip)):e.shots[e.i].on?.()}function eT(){if(mD?.on)return mD.end();q.seq&&(q.seq.skip=!0,Ew())}b9(`#next`).onclick=e=>{e.currentTarget.blur(),q.phase===`cockpit`&&!q.paused&&sS.hurry()},b9(`#skip`).onclick=e=>{e.currentTarget.blur(),eT()};function tT(e=!0){clearInterval(q.st),q.seq=null,q.seatPov=!1,uT(!1),Z.lampAt(null),Z.wall=1,gS.pilot.visible=!1,q.canopy=0,X.canopyT=0,q.power=.09,gC.x=gC.y=0;let t=()=>{Y.clear(),gS.clearStand(),gS.attend(),uC(!1),lw(`cockpit`),q.phase=`cockpit`,sS.begin()};if(!e)return t();dC(1,.01),setTimeout(()=>{t(),dC(0,1.2)},200)}var nT=[49.3,24,-54];function rT(e,t=1,n){let r=(q.dot??=document.body.appendChild(Object.assign(document.createElement(`div`),{id:`dot`}))).style;if(!e){r.display=`none`;return}let i=innerHeight/810,a=(16+14*t)*i,o=(e,n)=>Math.round(e+(n-e)*t),s=`${o(255,70)},${o(190,255)},${o(105,130)}`;r.cssText=`position:fixed;pointer-events:none;z-index:9;mix-blend-mode:screen;width:${a*2}px;height:${a*2}px;opacity:${e};left:${(n?(n.x+1)/2:.5)*innerWidth-a}px;top:${(n?(1-n.y)/2:.5)*innerHeight-a}px;background:radial-gradient(circle,rgba(255,255,245,1) 0,rgba(${s},.95) 9%,rgba(${s},.34) 22%,rgba(${s},.09) 50%,transparent 70%)`}function iT(e){uC(!0),q.view=`cine`,q.phase=`intro`,dC(1,.01);let t=gS.pilot,n=1.24,r=[[-23.4,-28.4],[-22,-22.6],[-19.9,-17.9],[yC.x,yC.z]],i=e=>gS.pilotAlong(r,e),a=(e,n,r,i)=>{let a=t.rotation.y,o=-Math.sin(a),s=-Math.cos(a);return x9(e.x+o*n-s*r,i,e.z+s*n+o*r)};Tw([{d:8.5,fov:e?e=>27+9*C9(.18,.72,e):36,on:()=>{if(gS.evacuate(),e)for(let[e,t]of[[900,()=>dC(0,3.2)],[2e3,()=>q.audio.klaxon()]])setTimeout(()=>q.phase===`intro`&&q.seq?.i===0&&t(),e);else dC(0,3),q.audio.klaxon();setTimeout(()=>q.phase===`intro`&&q.seq&&sC(`pa1`),3500)},cam:(t,n)=>{let r=x9(12+t*9,6.2,-7+t*6),i=x9(...nT);if(e){let e=C9(.2,.76,t);r.copy(i.clone().lerp(r,e))}ww(x9(-31+t*6.5,8-t*5.8,-46+t*28),r),e&&(q.cam.updateMatrixWorld(!0),rT(1-C9(2.6,4.4,n),1-C9(.1,1.5,n),i.project(q.cam)))}},{d:6,fov:31,on:()=>{rT(0),e&&dC(0,.3),b9(`#tag`).textContent=``,gS.fuel.start(sa-9.2)},cam:e=>ww(x9(-5+e*3,.7+e*.3,-46+e*5),x9(0,5,-8))},{d:8,fov:36,on:()=>gS.fuel.start(sa-3.2),cam:e=>{let t=C9(.1,.5,e);ww(x9(6.4-t*.8,1.15+t*.15,-2.6+t*.5),x9(4.6-t*1.5,1.15+t*.55,2.1-t*.9))}},{d:5,fov:34,on:()=>{t.visible=!0,aT(420,548)},cam:(e,t)=>{let r=i(t*n);ww(x9(-17.6-e*.5,.7+e*.45,-17.2-e*.3),x9(r.x+.2,1.2,r.z))}},{d:5.6,fov:e=>42+22*e,cam:(e,t)=>{let r=i(5*n+t*n);ww(a(r,-2.8+e*.9,.8-e*.25,1.95-e*.1),a(r,8,0,1.75-e*.05))}}],e=>{rT(0),clearInterval(q.st),t.visible=!1,b9(`#tag`).textContent=``;let n=()=>{uC(!1),e||(yC.x=t.position.x,yC.z=t.position.z,yC.yaw=Math.atan2(Math.sin(t.rotation.y),Math.cos(t.rotation.y)),yC.pitch=0,yC.vx=-Math.sin(yC.yaw)*1.2,yC.vz=-Math.cos(yC.yaw)*1.2),q.phase=`walk`,q.view=`walk`,q.walkAt=q.t,gS.fuel.start(0),fC(`W A S D`)};if(!e)return n();dC(1,.01),setTimeout(()=>{n(),dC(0,1)},200)})}function aT(e,t){clearInterval(q.st),q.st=setInterval(()=>e>500?q.audio.rung():q.audio.step(),t)}var oT=-10.95;function sT(e,t,n=1.7){let r=q.cam,i=q.eye,a=S9(q.t-i.t,0,.1);i.t=q.t,i.join&&=(i.off.copy(r.position).sub(e),!1),i.off.multiplyScalar(Math.exp(-a*4)),r.position.copy(e).add(i.off);let o=t.clone().sub(r.position),s=e=>Math.atan2(Math.sin(e),Math.cos(e)),c=s(Math.atan2(-o.x,-o.z)-i.yaw),l=Math.atan2(o.y,Math.hypot(o.x,o.z))-i.pitch,u=Math.hypot(c,l);i.w+=(Math.min(n,u*4.5)-i.w)*(1-Math.exp(-a*7));let d=u>1e-6?Math.min(1,i.w*a/u):0;i.yaw=s(i.yaw+c*d),i.pitch+=l*d,r.up.set(0,1,0),r.rotation.set(i.pitch,i.yaw,0,`YXZ`)}var cT=()=>{let e=X.group;return x9(0,X.rise,X.run).add(N).applyMatrix4(e.matrix.compose(e.position,e.quaternion,e.scale))};function lT(){document.pointerLockElement&&document.exitPointerLock(),uC(!0),q.view=`cine`,q.phase=`board`;let e=gS.pilot,t=-12.05,n=()=>{q.eye.join=!0};e.visible=!1,Z.wall=0,gS.honours(),gS.fold(0),gS.drive(0);let r=Math.hypot(yC.x+5.2,yC.z+12)<4,i=r?[yC.x,yC.z]:[-8.2,-10.6],a=i[1]>t?1:-1,o=[i,...(i[1]-t)*a>1.55&&i[0]<-4.5&&i[0]>-6.4?i[0]<-5.5?[[-6.35,t+a*2.05],[-6.4,t+a*1.15]]:[[-4.6,t+a*1.95],[-4.75,t+a*1.25]]:[],...((i[1]-t)*a>1.55&&i[0]<-5.5?[]:[-4.5,-5.5,-6]).filter(e=>i[0]>e+.3).map(e=>[e,t+a*1.08]),[-6.1,t+a*.12],[-4.9,t]].filter((e,t,n)=>!t||t===n.length-1||Math.hypot(e[0]-i[0],e[1]-i[1])>.4),s=new Cn(o.map(([e,t])=>x9(e,0,t)),!1,`centripetal`),c=s.getLength(),l=Math.max(1.1,c/.95);r||(q.cam.position.set(i[0],1.71,i[1]),q.cam.rotation.set(-.05,-1.9,0,`YXZ`));{let e=new ut().setFromQuaternion(q.cam.quaternion,`YXZ`);q.eye={t:q.t,yaw:e.y,pitch:e.x,w:0,off:x9(),join:!1}}let u=0,d=e=>{X.canopyT=e},f=e=>8*C9(0,8.4,e),p=x9(-.92,4.86,oT),m=e=>cT().add(x9(-.28*e,-.09*e,0)),h=(e,t)=>setTimeout(()=>q.phase===`board`&&q.seq&&e(),t);Tw([{d:l,fov:64,cam:e=>{let n=e*e*(3-2*e),r=s.getPointAt(n);for(let e of gS.people){let t=r.x-e.position.x,n=r.z-e.position.z,i=Math.hypot(t,n);e.visible&&i<.7&&i>.01&&(r.x+=t/i*(.7-i),r.z+=n/i*(.7-i))}let i=n*c/.74,a=Math.min(1,4*e*(1-e)*1.4);Math.floor(i)!==u&&(u=Math.floor(i),q.audio.step()),sT(x9(r.x,1.71-Math.cos(i*Math.PI*2)*.019*a,r.z+Math.sin(i*Math.PI)*.018*a),x9(-3.9,1.25,t))}},{d:14.6,fov:e=>64+4*C9(0,.1,e),on:()=>{n(),e.visible=!0,q.tr=0,q.en=0},cam:(e,t)=>{let n=Math.min(17,.15+t*1.95);if(t<8.64)return gS.pilotClimb(n),function(e){let t=Math.floor(e+.26);t>(q.tr??0)&&t<17&&q.audio.rung(),q.tr=t}(n),dT(n);pT(Math.min(1,(t-8.64)/5.6))}},{d:3,fov:68,on:()=>{n(),q.canopy=1,q.power=.35,gS.pilotSit(0,J.alt+N.y+X.rise-.8,N.z+.12),uT(!0),gS.haul(1),q.audio.hydraulics(!0),h(()=>q.audio.clunk(),2500)},cam:(e,t)=>{d(1),gS.near=Math.min(1,t/2.7),gS.fold(S9((t-.8)/1.7,0,1)),gS.drive(0,t),sT(cT(),x9(-1.3,4.36,-12.17))}},{d:4.4,fov:68,on:()=>{q.seatPov=!0,Z.wall=0,aT(420,590),q.audio.play(`creak`,{g:.35,vary:.1}),h(()=>q.audio.play(`creak`,{g:.28,vary:.12}),1900)},cam:(e,n)=>{let r=f(n);d(1),gS.drive(r,n),sT(cT(),x9(-3.2-r,3.55-C9(0,3.4,n),t))}},{d:9.4,fov:68,on:()=>{clearInterval(q.st),q.canopy=0,q.audio.rails(4.8),h(()=>q.audio.rails(4.8),4700)},cam:(e,t)=>{gS.drive(f(t+4.4),t),d(1-.655*C9(-.04,1.04,e));let n=oT-X.slide;sT(cT(),e<.46?x9(-.62,3.95,Math.min(-12.7,n-.3)):x9(0,4.42,-13.6))}},{d:6.8,fov:60,on:()=>{h(()=>q.audio.hydraulics(!0),1500),h(()=>{q.audio.clunk(),q.audio.rails(3.8)},3350)},cam:e=>{d(e<.49?.345-.049*C9(.22,.49,e):.296-.176*C9(.5,.98,e)),Z.lampAt(x9(-.55,4.95,-11.45)),sT(m(C9(0,.24,e)),p)}},{d:3.2,fov:60,on:()=>{q.canopy=.004;for(let e=0;e<6;e++)h(()=>q.audio.lock(e),350+e*130);h(()=>q.audio.hydraulics(!0),1300),h(()=>q.audio.clunk(),2700)},cam:e=>{Z.lampAt(x9(-.55,4.95,-11.45)),d(.004+.116*(1-C9(.04,.42,e))),Z.wall=C9(.42,.86,e),sT(m(1-C9(.62,1,e)),e<.72?p:x9(0,4.3,-13))}},{d:3.6,fov:e=>60+4*C9(0,.6,e),on:()=>{q.canopy=0,Z.lampAt(null),Z.wall=1,e.visible=!1,d(0),Y.clear(),gS.clearStand(),q.view=`cockpit`,q.power=.09},cam:()=>{d(0);let e=cT();sT(e,e.clone().add(x9(0,-.2955,-.9553)))}}],tT)}function uT(e){let t=gS.pilot.bones[4];t.scale.setScalar(e?.001:1),t.updateMatrixWorld(!0)}function dT(e){let t=gS.pilot,n=C9(12.4,16.4,e);uT(!1),t.tick(0,q.t),t.updateMatrixWorld(!0);let r=x9(0,.1,-.13).applyMatrix4(t.bones[4].matrixWorld);uT(!0);let i=x9(1,-.5+.3*C9(2,7,e)-.12*Math.sin(e*Math.PI)*(1-n),.05*Math.sin(e*Math.PI)).normalize().lerp(x9(.05,4.55,N.z+.1).sub(r).normalize(),n);sT(r,r.clone().add(i))}var fT=[[0,.05,4.55,-11.95],[.12,-.1,4.15,-12.1],[.32,.15,3.85,-12.4],[.5,.12,3.6,-13.05],[.66,.05,3.85,-13.8],[.84,0,4.3,-14.8],[1,0,4.42,-15.4]];function pT(e){let t=gS.pilot,n=J.alt+N.y+X.rise-.8;gS.pilotEnter(e,0,n,N.z+.12);for(let[t,n]of[.15,.29,.44,.6,.74,.93].entries())e>=n&&q.en===t&&(q.en++,t<3?q.audio.rung():q.audio.clunk());uT(!1),t.tick(0,q.t),t.updateMatrixWorld(!0);let r=x9(0,.1,-.13).applyMatrix4(t.bones[4].matrixWorld);uT(!0);let i=x9(0,J.alt+N.y+X.rise,N.z+X.run);r.lerp(i,C9(.8,1,e));let a=1;for(;a<fT.length-1&&e>fT[a][0];)a++;let o=fT[a-1],s=fT[a],c=fT[Math.max(0,a-2)],l=fT[Math.min(fT.length-1,a+1)],u=(e-o[0])/(s[0]-o[0]),d=e=>.5*(2*o[e]+(s[e]-c[e])*u+(2*c[e]-5*o[e]+4*s[e]-l[e])*u*u+(3*o[e]-c[e]-3*s[e]+l[e])*u*u*u);sT(r,x9(d(1),d(2),d(3)))}var mT=(()=>{let e,t=0,n={traverse:n=>e.slice(t,t+2).forEach(n),traverseVisible(){}};return()=>{if(e&&t>=e.length)return;if(!e){let t=new Set;e=[],q.near.traverse(n=>{if(!n.material||!(n.isMesh||n.isPoints||n.isLine||n.isSprite))return;let r=[].concat(n.material).map(e=>e.uuid).join()+[!!n.isInstancedMesh,!!n.instanceColor,!!n.isSkinnedMesh,n.receiveShadow,Object.keys(n.geometry?.attributes??{}).join()];t.has(r)||(t.add(r),e.push(n))}),mT.to=new ei(8,8)}let r=Z.group,i=r.visible,a=performance.now(),o=eS.getRenderTarget();r.visible=!0,eS.setRenderTarget(mT.to);do eS.compile(n,q.cam,q.near),t+=2;while(t<e.length&&performance.now()-a<4);eS.setRenderTarget(o),r.visible=i,t>=e.length&&mT.to.dispose()}})(),hT=new en,gT=new I(1,0,0),_T=()=>hT.setFromAxisAngle(gT,-(X.tilt||0));function vT(e){let t=G(J,W),n=J.v*3.6;if(q.phase===`takeoff`&&(J.ground?(n>60&&lC(`caps1`)&&fC(`A D`),n>330&&lC(`vr`)&&(fC(`S`,6),q.audio.ping())):(q.phase=`climb`,sC(`airborne`))),q.phase===`climb`&&tS.mode!==`ground`&&(q.phase=`cruise`),q.phase===`cruise`&&!oS.done&&!oS.on&&J.mode===0&&J.M<1.3&&oS.begin(),oS.update(e,q.t),!oS.done&&J.ker<8&&q.phase===`cruise`&&!J.form&&lC(`dry`)&&q.msg(`Kerosene low. <kbd>H</kbd> back to the tanker &nbsp; <kbd>N</kbd> skip`,9),q.phase===`cruise`&&((J.mode===0&&J.M>2.75&&lC(`m3`)||J.mode===1&&J.M>5.4&&lC(`m5`))&&(q.warp=1,q.audio.ping()),J.hi&&J.mode&&!J.bor&&!J.boost&&TS(!1),J.boost===1&&lC(`boron`)&&(q.warp=1,rS.boron(),rC(`Boron. On up to 68 km`,6)),J.boost===2&&!J.dive&&lC(`coast`)&&(q.warp=1,q.audio.jolt(.5),q.shake=.8,rC(`Boron finished. You are gliding`,7)),t<420&&$.cityIdx()>=0&&lC(`tgt`)&&rC(`Target area. Camera <kbd>C</kbd>`,5),J.M>7&&J.mode===2&&lC(`m10`)&&sC(`mach10`)),lS.update(e),aS.guard(e),J.boost===1&&(q.shake=Math.max(q.shake||0,.22)),J.back&&J.boost&&lC(`back`)&&(rS.hit(.5),q.audio.jolt(.8),rC(`Scramjet running`,6)),hf.hi!==(J.hi&&!J.back)&&(hf.hi=J.hi&&!J.back,$.bake(),$.dirty()),q.phase===`egress`){let e=G(J,ff);(cS.down||e<1150&&Math.abs(rp(tp(J,ff)-J.hdg))<.8)&&cS.descend(e),e<700&&!Y.deaf&&lC(`home`)&&sC(`home`)}J.mode===2&&J.fuel<=0&&Y.over()&&!Y.lost&&Y.wound(`fuel`),cS.on&&cS.update(e);let r=$.route[$.idx];if(r&&(q.phase!==`egress`||$.idx<$.route.length-1)){let e=G(J,r);(e<20||e<700&&Math.abs(rp(tp(J,r)-J.hdg))>1.75)&&($.idx++,q.audio.way())}TT(e),q.warp=Math.min(q.warp,J.ap?Sw():1);let i=!1,a=0,o=0,s=!1;if(hf.low=J.alt<9e3?J.over??J.alt:null,tS.mode===`high`&&(J.alt>9e3||q.away()))for(let e of _f){let t=e.ghost?1e9:G(J,e);t<e.r&&lS.blind!==e&&((!i||t<a)&&(i=e,a=t),o=Math.max(o,wf(t,e.r)),s||=gf())}q.radar=i,[`cruise`,`egress`].includes(q.phase)&&(fS.update(pS.heard?e*3.4:e,hS.lure?null:pS.heard||i),iS.watch(e,hf.hi||!fS.on||hS.lure?0:o,s&&!rS.fly&&!rS.ign)),i&&(q.exposed=(q.exposed||0)+J.v*e/1e3,lC(`rad`+i.name)&&lC(`norad`)&&sC(`norad`),q.t-(q.nr??-99)>(iS.lock>.6?1.2:iS.lock>.3?4:14)&&(q.nr=q.t,Y.deaf||q.audio.rwr())),J.T>2490&&!Y.lost&&q.t>(q.nh||0)&&(q.nh=q.t+6,q.audio.alarm(),lC(`heat`)&&sC(`heat`),q.warp=1),J.crashed&&!q.dead&&(q.dead=!0,Y.end(),q.audio.blast(),J.crashed===`self`?(b9(`#fade`).style.background=`#fff`,dC(1,.05),setTimeout(()=>{b9(`#fade`).style.transition=`opacity 1.2s, background-color .5s`,b9(`#fade`).style.background=`#000`},260)):dC(1,.25),lw(`chase`),sC(`fail`),setTimeout(()=>eE({ground:`Terrain impact.`,overrun:`The aircraft ran off the runway.`,heat:`The skin burned through. Structural breakup.`,missile:`Shot down. You stayed in the radar too long.`,fighter:`Shot down by fighters. You came down for the turn within their reach.`,self:`There was no aircraft. There was no pilot. There was no flight.`,flak:`Shot down by guns near the target.`,lost:ET,short:`Touched down off the runway.`,hard:`Hit the runway too hard. The gear collapsed.`,belly:`Hit the runway too hard with no wheels.`}[J.crashed],J.crashed),J.crashed===`self`?6500:4500))}var yT=q.head=new i_,bT=0,xT=0,ST=0,CT=-99,wT=()=>J.up&&J.boost===2?1-Cg(J):0;function TT(){if(J.ground||Y.lost)return;let e=q.t;(J.jet>.2||J.up&&J.ap&&Cg(J)<.3&&Math.random()<.004)&&e>bT&&(bT=e+.17+Math.random()*.12,q.audio.gas((mC.KeyD||mC.ArrowRight?1:0)-(mC.KeyA||mC.ArrowLeft?1:0)),q.shake=Math.max(q.shake||0,.1)),J.coughs!==ST&&(J.coughs>ST&&(q.audio.boom(),q.audio.jolt(.9),q.shake=Math.max(q.shake||0,1.7),q.flash=Math.max(q.flash||0,.12),q.warp=1,rC(`The intake choked. Ease off the turn`,4)),ST=J.coughs),Math.abs(J.n)>2.4&&e>xT&&(xT=e+3.4/Math.abs(J.n)+Math.random()*1.5,q.audio.creak(Math.min(.7,.12*Math.abs(J.n)))),!J.ap&&!J.form&&r_[J.at]&&e>tC&&e>CT+4&&!iS.on&&!q.pip&&lC(`feel`+J.at)&&(CT=e,rC(r_[J.at],7))}q.retry=()=>{b9(`#end`).style.display=`none`,dC(1,.01),cS.begin(!0)},q.debrief=e=>eE(e);var ET=`The Americans have the wreck, and you. You never touched the red switch.`;function eE(e,t){if(q.phase===`end`)return;q.phase=`end`,document.pointerLockElement&&document.exitPointerLock(),lw(`chase`);let n=Object.keys(Q.best).length,r=n?Math.round(Object.values(Q.best).reduce((e,t)=>e+t.score,0)/n):0,i=Math.round(q.exposed||0),a=t===`self`?`НЕ БЫЛО`:t===`lost`?`ПРЕДАТЕЛЬ`:e?`ПОГИБ`:n>=5&&r>70?`ГЕРОЙ<br>СОВЕТСКОГО СОЮЗА`:n>=3?`ОТЛИЧНО`:n?`УДОВЛ.`:`ПРОВАЛ`,o=e||(n>=5&&r>70?`Hero of the Soviet Union. This flight never happened.`:n>=3?`The General Staff has the film. You have a train ticket.`:n?`Satisfactory. They wanted more.`:`No usable frames. Moscow is asking questions.`);b9(`#end`).innerHTML=`<header><div><h1>${t===`self`?`«БОРЗОГО» НЕ СУЩЕСТВОВАЛО`:e?`СВЯЗЬ ПОТЕРЯНА`:`РАЗБОР ПОЛЁТА`}</h1><p class="big">${T(o)}</p></div><div class="stamp">${a}</div></header><table>${[[`Profile`,q.high?`High, near space`:`Low, 35 km`],[`Equipment`,q.guide?hS.dropped?`Decoy drone, dropped`:hS.spec.en:hS.dropped?c.decoy.ru:hS.spec.ru],[`Targets on film`,`${n} of 5${n?`, average ${r}/100`:``}`],[`Top speed`,`Mach `+J.maxM.toFixed(1)],[`Highest altitude`,(J.maxA/1e3).toFixed(1)+` km`],[`Hottest skin`,Math.round(J.maxT).toLocaleString(`ru`)+` °C`],[`Distance flown`,Math.round(J.flown).toLocaleString(`ru`)+` km in `+Math.round(J.time/60)+` min`],[`Time inside enemy radar`,i?i+` km of track`:`never detected`],[`Over the target`,fS.surprise==null?`not reached`:fS.surprise?`by surprise`:`they were warned`],[`Missiles fired at you`,iS.n||`none`],...lS.found?[[`Radar sites found`,lS.found]]:[],...lS.ship?[[`Carrier group`,lS.ship+`/100`]]:[],...cS.rows(),...(e=>e.length?[[`Broken off or burst`,e.map(e=>T(e)).join(`, `)]]:[])([J.torn&&`landing gear`,J.noBrake&&`air brake`,J.noChute&&`brake chute`,J.tyres&&`tyres`].filter(Boolean)),...J.lights<3?[[`Igniters used`,3-J.lights]]:[],[`Fuel left`,Math.round(J.fuel)+`%`]].map(([e,n])=>`<tr><td>${T(e)}</td><td>${t===`self`?`<span style="display:inline-block;background:#050505;width:${60+e.length*5}px;height:1.05em;vertical-align:middle"></span>`:T(String(n))}</td></tr>`).join(``)}</table><button class="go" onclick="location.reload()">${T(`Fly again`)}</button>${e&&cS.on?` <button class="go" onclick="__game.retry()">`+T(`Try the landing again`)+`</button>`:``}<div class="gal">${[...Q.photos].sort((e,t)=>t.score-e.score).slice(0,12).map(e=>`<figure><img src="${e.url}" alt="Reconnaissance frame"><figcaption>${e.T?`<b>${e.T.ru}</b> · ${e.score}/100${q.guide?`<br>`+e.T.en:``}`:T(`No target`)}</figcaption></figure>`).join(``)}</div>`,nE(t===`lost`?`coward`:t===`self`?`self`:!!e,()=>{b9(`#end`).style.display=`block`,dC(0,1.5)})}function tE(){return{base:c2(df.lat,df.lon),shore:$.shore,usa:nf.reduce((e,t,n)=>(n%2&&e.push(c2(t,nf[n-1])),e),[]),pole:c2(90,0),mach:J.maxM>.05?J.maxM:10,photos:Object.values(Q.best).sort((e,t)=>t.score-e.score).slice(0,5).map(e=>e.thumb)}}function nE(e,t){uC(!0),dC(1,.01);let n=tE();h(()=>import(`./outro-Dc1WEGnD.js`).then(t=>t.outro(q,X,e,n)),__vite__mapDeps([0,1,2,3,4]),import.meta.url).catch(e=>{console.warn(`outro`,e),q.outro=null}).then(e=>{let n=()=>{e?.end(),uC(!1),t()};if(!e)return n();let r=0;Tw([{d:1e6,fov:60,on:()=>{dC(0,.3),e.start()},cam:(t,n)=>{e.tick(n-r)&&(q.seq.t=1e9),r=n}}],n)})}var rE={T:[`TURBOJET`,`RAMJET`,`SCRAMJET`,`BORON`]},iE=e=>e>5999?`--:--`:`${String(Math.floor(e/60)).padStart(2,`0`)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,aE=()=>J.prog();function oE(e,t){if(cE.update(J,t),q.satp&&!iS.on)return lE(e,t);if(sS.on)return sS.crt(e,t);if(cS.on)return cS.crt(e,t);let n=hf.hi?900:450,r=210/n,i=$.route[$.idx],a=(t,n,r,i=24,a=`left`,o=`#66ff9a`)=>{e.fillStyle=o,e.font=i+`px "PT Mono"`,e.textAlign=a,e.fillText(t,n,r)};e.strokeStyle=`#66ff9a`,e.lineWidth=2;let o=(J.hdg*57.2958+360)%360;{let e=hS.live>0?hS.lure?`DECOY WORKING`:`TURN AWAY`:hS.kind===`decoy`?`DECOY READY`:pS.on?`RADAR ON`:J.lean?`BANKED`:J.light&&J.cool<100?`COOLANT ${Math.ceil(J.cool)}%`:hS.kind===`gas`?`GAS ${Math.ceil(J.gas)}%`:J.tough?`ARMOUR ${Math.ceil(J.plate)}%`:``;e&&a(e,14,92,21,`left`,`#ffd36a`)}if(i){let t=G(J,i),n=rp(tp(J,i)-J.hdg),o=Math.round(n*57.3);a(`NEXT `+(G(i,W)<60&&Y.opened?`AMBER`:G(i,ff)<60?`PIER`:`POINT `+($.idx+1)),14,32,27),a(Math.round(t)+` km`,498,32,27,`right`),a(`TIME `+iE(t*1e3/Math.max(1,J.v)),14,62),a(Math.abs(o)<2?`ON COURSE`:o>0?`STEER ${o}° >>`:`<< STEER ${-o}°`,498,62,24,`right`,Math.abs(o)<2?`#66ff9a`:`#ffd36a`);let s=Math.min(196,t*r);e.setLineDash([9,6]),e.beginPath(),e.moveTo(256,318),e.lineTo(256+Math.sin(n)*s,318-Math.cos(n)*s),e.stroke(),e.setLineDash([]),e.beginPath(),e.arc(256+Math.sin(n)*s,318-Math.cos(n)*s,7,0,7),e.fillStyle=`#66ff9a`,e.fill()}else a(`NO ROUTE`,14,32,27,`left`,`#ffd36a`);e.lineWidth=1.6;for(let t of[70,140,210])e.beginPath(),e.arc(256,318,t,Math.PI*1.14,Math.PI*1.86),e.stroke();for(let t=-65;t<=65;t++){let n=Math.round(o+t),r=(n-o)/57.3;n%10||(e.beginPath(),e.moveTo(256+Math.sin(r)*222,318-Math.cos(r)*222),e.lineTo(256+Math.sin(r)*210,318-Math.cos(r)*210),e.stroke(),n%30==0&&a(String((n+360)%360).padStart(3,`0`),256+Math.sin(r)*192,318-Math.cos(r)*192+6,19,`center`))}e.beginPath(),e.moveTo(256,300),e.lineTo(267,329),e.lineTo(245,329),e.closePath(),e.stroke();for(let[e,t]of[[70,n/3],[140,n/1.5]])a(String(t),256+e*.905+4,318-e*.426+16,17,`left`,`#2f9a5c`);if(tS.mode===`high`){e.save(),e.beginPath(),e.moveTo(256,318),e.arc(256,318,208,Math.PI*1.14,Math.PI*1.86),e.closePath(),e.clip();{let t=aS.post;if(J.up){let n=G(J,t),i=rp(tp(J,t)-J.hdg),o=256+Math.sin(i)*n*r,s=318-Math.cos(i)*n*r;e.strokeStyle=`#ffd36a`,e.lineWidth=2.5,t.sure||e.setLineDash([3,9]),e.beginPath(),e.arc(o,s,t.R*r,0,7),e.stroke(),e.setLineDash([]),a(`F-14`,o,s+6,19,`center`,`#ffd36a`)}}for(let t of Cf()){let i=G(J,t);if(i>n+t.r)continue;let o=rp(tp(J,t)-J.hdg),s=256+Math.sin(o)*i*r,c=318-Math.cos(o)*i*r;e.strokeStyle=`#ff8a6a`,e.lineWidth=t.sure?2:1.4,e.setLineDash(t.sure?[5,6]:[2,11]),e.beginPath(),e.arc(s,c,t.r*r,0,7),e.stroke(),e.setLineDash([]),e.beginPath(),e.moveTo(s,c-9),e.lineTo(s+8,c+6),e.lineTo(s-8,c+6),e.closePath(),e.stroke(),a(t.name,s+13,c+6,17,`left`,`#ff8a6a`)}e.restore()}let s=q.kmPct?J.fuel*q.kmPct:0;if(a(`HDG `+String(Math.round(o)%360).padStart(3,`0`)+`°`,14,386,25),a(s?`RANGE ${Math.round(s/100)*100} km`:`FUEL ${Math.round(J.fuel)}%`,376,386,21,`right`,J.fuel<12?`#ff8a6a`:`#66ff9a`),iS.on&&t%.3<.22&&(e.fillStyle=`#2a0906`,e.fillRect(96,168,320,44),a(iS.t>25.6?`MISSILE LOST`:iS.t<20&&Math.floor(t/1.4)%2?iS.jet?`CHANGE BANK`:`TURN HARD`:`MISSILE ${iS.d<10?iS.d.toFixed(1):Math.round(iS.d)} km`,256,200,32,`center`,`#ff8a6a`)),lS.blind&&!q.radar&&!iS.on&&(a(`JAMMING`,14,286,24,`left`,`#66ff9a`),a(`${Math.ceil(lS.t)} s`,14,320,32)),q.radar&&!iS.on){let e=iS.lock,n=e<.3||t%(e<.6?1:.4)<(e<.6?.7:.26),r=`#ff8a6a`;n&&a(fS.on?`WARNED`:`IDENT ${Math.floor(fS.level*100)}%`,14,286,24,`left`,r),a(q.radar.known?Math.round(G(J,q.radar))+` km`:`? km`,14,320,32,`left`,r),a(`BRG `+(q.radar.known||lS.ears?sE(q.radar):`---`),14,348,21,`left`,r)}if(lS.now&&!iS.on){let t=lS.now,n=`#ffd36a`,r=tp(J,t)-J.hdg;a(`SIGNAL `+sE(t),498,286,21,`right`,n),a(`FIX ${Math.floor(100*t.fix)}%`,498,314,26,`right`,n),e.strokeStyle=n,e.setLineDash([3,7]),e.beginPath(),e.moveTo(256,318),e.lineTo(256+Math.sin(r)*205,318-Math.cos(r)*205),e.stroke(),e.setLineDash([])}}var sE=e=>String(Math.round(tp(J,e)*57.2958+360)%360).padStart(3,`0`)+`°`,cE=q.link=new pp;function lE(e,t){let n=`#66ff9a`,r=`#2f9a5c`,i=`#17502f`,a=Y.deaf,o=(t,r,i,a=24,o=`left`,s=n)=>{e.fillStyle=s,e.font=a+`px "PT Mono"`,e.textAlign=o,e.textBaseline=`alphabetic`,e.fillText(t,r,i)},s=ep(S9(J.lat*.55,14,38),J.lon),c=e=>e<=1?e:1+(e-1)*.29,l=e=>{let t=Math.hypot(...e),n=c(t/lf)/t*62,r=Ef(e,s.e)*n,i=-Ef(e,s.s)*n,a=Ef(e,s.u)*n;return[256+r,196-i,a,a<0&&Math.hypot(r,i)<62]},u=(t,n,r,i=[])=>{e.strokeStyle=n,e.lineWidth=r,e.setLineDash(i),e.beginPath();let a=!1;for(let n of t){let[t,r,,i]=l(n);i?a=!1:(a?e.lineTo(t,r):e.moveTo(t,r),a=!0)}e.stroke(),e.setLineDash([])};e.lineJoin=`round`;{let t=e.createRadialGradient(256,196,62*.6,256,196,62);t.addColorStop(0,`rgba(40,150,90,.05)`),t.addColorStop(1,`rgba(90,240,150,.28)`),e.fillStyle=t,e.beginPath(),e.arc(256,196,62,0,7),e.fill(),e.strokeStyle=r,e.lineWidth=2,e.stroke()}e.strokeStyle=n,e.lineWidth=1.3,e.beginPath();for(let{a:t,size:n}of SE.coast()??[]){if(n<9)continue;let r=!1;for(let n=0;n<t.length;n+=12){let[i,a,o]=l([t[n]*lf,t[n+1]*lf,t[n+2]*lf]);o<2?r=!1:(r?e.lineTo(i,a):e.moveTo(i,a),r=!0)}}e.stroke(),u(Array.from({length:121},(e,t)=>Tf(0,t*3,42164)),i,2);for(let e=0;e<4;e++)u(Array.from({length:91},(t,n)=>dp(e,J.time||0,n/90*Math.PI*2)),i,1.6,[5,6]);let[d,f]=l(Tf(J.lat,J.lon,lf*1.01)),p=a?[]:cE.link.filter(Boolean);for(let n of cE.sats){let[i,a,,o]=l(n.p),s=p.find(e=>e.id===n.id);if(o)continue;if(!s){e.fillStyle=r,e.beginPath(),e.arc(i,a,3.6,0,7),e.fill();continue}let c=s.locked||t%.5<.3;if(s.locked&&(e.strokeStyle=`rgba(102,255,154,.75)`,e.lineWidth=2,e.setLineDash([7,6]),e.lineDashOffset=-t*30,e.beginPath(),e.moveTo(d,f),e.lineTo(i,a),e.stroke(),e.setLineDash([])),c){let t=e.createRadialGradient(i,a,0,i,a,21);t.addColorStop(0,`rgba(190,255,215,.95)`),t.addColorStop(.3,`rgba(102,255,154,.45)`),t.addColorStop(1,`rgba(102,255,154,0)`),e.fillStyle=t,e.fillRect(i-21,a-21,42,42),e.fillStyle=`#efffF4`,e.beginPath(),e.arc(i,a,5.5,0,7),e.fill()}}e.fillStyle=`#ffd36a`,e.beginPath(),e.arc(d,f,4.2,0,7),e.fill();let m=p.some(e=>e.locked);if(o(`SATELLITES`,14,32,26),o(a||!p.length?`NO LINK`:m?`LOCKED`:`ACQUIRING`,498,32,26,`right`,a||!p.length?`#ff8a6a`:n),a)return o(`PLASMA. NO SIGNAL GETS THROUGH`,256,378,22,`center`,`#ff8a6a`);[0,1].forEach(e=>{let t=cE.link[e],i=356+e*28;o(t?t.en.toUpperCase()+` `+t.slot:e?`MOLNIYA`:`GEOSTATIONARY`,14,i,22,`left`,t?.locked?n:r),o(t?`EL ${Math.round(t.el)}°`:`BELOW HORIZON`,498,i,22,`right`,t?.locked?n:r)})}function uE(){q.satp=!q.satp,q.audio.click()}function dE(e,t){let n=(t,n,r,i=34,a=`left`,o=`#66ff9a`)=>{e.fillStyle=o,e.font=i+`px "PT Mono"`,e.textAlign=a,e.fillText(t,n,r)},r=q.high,i=r?22:11,a=e=>24+e/i*976,o=[2.7,5.35,r&&!J.boost&&!J.back?7.8:0][J.mode],s=[[0,3.4,`TURBOJET`],[2.7,6.4,`RAMJET`],[5.35,11,`SCRAMJET`]];r&&s.push([7.8,20.2,`BORON`]),s.forEach(([t,r,i],o)=>{let s=14+o%3*28,c=o===(J.up?J.boost===1?3:-1:J.mode);e.fillStyle=c?`#3fd977`:`rgba(102,255,154,.20)`,e.fillRect(a(t),s,a(r)-a(t),24),n(i,a((t+r)/2),s+20,21,`center`,c?`#04140a`:`#66ff9a`)});let c=a(Math.min(i,J.M));e.fillStyle=`#ffe9a8`,e.fillRect(c-2,8,4,100),e.beginPath(),e.moveTo(c,100),e.lineTo(c+10,116),e.lineTo(c-10,116),e.fill();for(let e=0;e<=i-1;e+=r?4:2)n(e,a(e),128,20,e?`center`:`left`,`rgba(102,255,154,.7)`);let l=o&&J.M>=o;n(`MACH `+J.M.toFixed(2),24,176,38),n(J.out?`FLAMEOUT`:J.buzz>.2?`INTAKE BUZZ: EASE OFF`:J.unstart?`ENGINE UNSTART`:J.run?J.brake&&J.ground?`BRAKE ON`:J.sprint?`SPRINT M ${u_}`:l?`${rE.T[J.mode+1]} READY`:o?`${rE.T[J.mode+1]} AT M ${o.toFixed(1)}`:J.up?J.boost===1?`BORON ${Math.round(J.bor)}%`:J.dive?`BRAKING TO M 10`:Cg(J)<.5?`GLIDE ON GAS JETS`:`GLIDE`:`CRUISE M 10`:`ENGINES OFF`,1e3,176,34,`right`,l&&t%.8<.5||J.unstart||J.buzz>.2?`#ffd36a`:`#66ff9a`);let u=pe[J.stage],d=X.moving>.02,f=aE(),p=J.alt/1e3;n(`SHAPE `+u[1].toUpperCase()+(d?` · MOVING`:``),24,226,32,`left`,d?`#ffd36a`:`#66ff9a`),n(`THRUST ${Math.round(J.thr*100)}%`,1e3,226,32,`right`),n(J.ground?`LIFT OFF AT 330 km/h`:q.ab?`AIR BRAKE OUT`:J.sprint?J.over===null?J.alt>6500?`TILES ${Math.ceil(J.paint)}%`:`NO GROUND DATA HERE`:`ABOVE GROUND ${Math.round(J.over)} m`:p<f-(J.up?7:.8)?`CLIMB TO ${f.toFixed(0)} km`:p>f+(J.up?9:1.5)?`DESCEND TO ${f.toFixed(0)} km`:J.boost===2&&J.up?`ON GLIDE PROGRAMME`:`ON CLIMB PROGRAMME`,24,276,32,`left`,q.ab?`#ffd36a`:`#66ff9a`);let m=Math.round(J.limit-J.T);J.mode===0?n(`KEROSENE ${Math.round(J.ker)}%`,1e3,276,32,`right`,J.ker>12?`#66ff9a`:`#ff8a6a`):n(m>150?`HEAT MARGIN ${m}°`:`TOO HOT: SLOW DOWN`,1e3,276,32,`right`,m>150?`#66ff9a`:`#ff8a6a`)}var fE=()=>pS.on?1:q.focus===`sight`?.35:q.pip?.5:1;function pE(){let e=mf[Q.sel],t=Q.project(e,y2),n=t.front&&Math.abs(t.x)<.95&&Math.abs(t.y)<.95,r=!Q.goal&&Q.defocus<.25,i=Math.abs(Q.err||0)<.012,a=mf.findIndex(e=>!Q.best[e.id]),o=Q.slant*1e3*Q.fov*uf/1024,s=Q.err>0?`FASTER`:`SLOWER`,[c,l,u]=Q.blind?[`BANK TO AIM`,`#ffd36a`]:Q.left?Q.scan?lS.under(Q.aim)?Q.defocus>.25?[`FOCUSING`,`#ffd36a`]:[Q.held?`CARRIER GROUP`:`SUSPECTED SITE`,`#8fe09a`,`shoot`]:[`LOOKING FOR RADARS`,`#ffd36a`]:Q.stop?(t=>t>0&&Math.abs(rp(tp(J,e)-J.hdg))<1.5?[`IN REACH IN ${t} km`,`#ffd36a`]:bE.on&&bE.goal===Q.sel&&J.ap?[`IN REACH IN ${Math.round(bE.left)} km`,`#ffd36a`]:[q.guide&&!J.up?`OUT OF REACH: TURN BACK ${Q.sel+1}`:`OUT OF REACH`,`#ff9a80`,J.up||q.demo?.on?null:`t`+Q.sel])(Math.round(G(J,e)-Q.wide)):Q.goal?[`TURNING TO TARGET`,`#ffd36a`]:Q.best[e.id]?[`ON FILM`,`#8fe09a`,a<0?null:`t`+a]:r?i?n?o>4.8&&Q.fov>Q.tight+.01?[q.guide?`STEADY: ZOOM IN`:`STEADY`,`#ffd36a`,`zin`]:Q.off>72?[q.guide?`STEADY: GET CLOSER`:`STEADY`,`#ffd36a`,`shoot`]:[q.guide?`STEADY: SHOOT`:`STEADY`,`#8fe09a`,`shoot`]:[`TARGET OUT OF FRAME`,`#ffd36a`,`t`+Q.sel]:[q.guide?`DRIFTING: HOLD ${Q.err>0?`E`:`Q`}`:`DRIFT `+s,`#ffd36a`,Q.err>0?`ve`:`vq`]:[`FOCUSING`,`#ffd36a`]:[`FILM FINISHED`,`#ff9a80`];return{T:e,p:t,inF:n,say:c,col:l,need:q.guide?u:null}}var mE=[140,620],hE=(e,t,n,r,i,a=11,o=26)=>{e.fillStyle=`#b9b09a`;for(let s=t-(i%o+o)%o;s<n;s+=o)s+13>t&&e.fillRect(Math.max(t,s),r,Math.min(13,n-s,s+13-t),a)};function gE(e,t,n,r){let i=Q.photos.filter(e=>!e.sar),a=i.length;if(!a)return;let o=performance.now()-(q.shotT||0),s=C9(mE[0],mE[1],o);if(o>2200)return;let c=n-162,l=t-176;if(s<1){let r=s*(t+44),o=t+44-r;e.save(),e.beginPath(),e.rect(0,0,o,n),e.clip(),e.fillStyle=`#0b0a08`,e.fillRect(0,0,o,n),e.drawImage(i[a-1].thumb,(t-n)/2-r,0,n,n),e.fillStyle=`#0b0a08`,e.fillRect(0,0,o,40),e.fillRect(0,n-40,o,40),hE(e,0,o,14,r,14,48),e.restore()}e.fillStyle=`#0b0a08`,e.fillRect(0,c,t,n-c);let u=(a-1+s)*130;hE(e,0,t,c+3,u,8),hE(e,0,t,c+135,u,8);for(let t=a-1;t>=0;t--){let n=l-(a-t)*130+(1-s)*130;if(n<-116)break;e.drawImage(i[t].thumb,n,c+15,116,116),r(String(t+1),n+6,c+30,20)}e.strokeStyle=`#d9d2ba`,e.lineWidth=3,e.strokeRect(l-2,c+14,120,119)}var _E={"TURNING TO TARGET":``,FOCUSING:``,STEADY:``,"STEADY: SHOOT":`SHOOT`,"STEADY: ZOOM IN":`ZOOM IN`,"STEADY: GET CLOSER":`GET CLOSER`,"TARGET OUT OF FRAME":``},vE=e=>_E[e]??e.replace(`DRIFTING: `,``).replace(`OUT OF REACH: `,``);function yE(e,t){let n=pS.on?{}:pE(),r=1152,i=(t,n,r,i=34,a=`left`,o=`#ffffff`)=>{e.font=`${i}px "PT Mono"`,e.textAlign=a,e.lineJoin=`round`,e.strokeStyle=`rgba(0,0,0,.72)`,e.lineWidth=i*.26,e.strokeText(t,n,r),e.fillStyle=e.strokeStyle=o,e.lineWidth=1.6,e.strokeText(t,n,r),e.fillText(t,n,r)};if(e.clearRect(0,0,r,800),e.textBaseline=`middle`,pS.on)return pS.hud(e,i);if(Q.blind){e.fillStyle=`#020202`,e.fillRect(0,0,r,800),i(J.lean?`BANKING`:q.guide?`BANK TO AIM: Y`:`BANK TO AIM`,576,400,54,`center`);return}e.strokeStyle=`rgba(255,255,255,.75)`,e.lineWidth=3,e.beginPath();for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])e.moveTo(576+t*26,400+n*26),e.lineTo(576+t*58,400+n*58);e.stroke();let a=(n.p.x+1)/2*r,o=(1-n.p.y)/2*800;if(e.strokeStyle=`#ffffff`,e.lineWidth=4,e.shadowColor=`#000`,e.shadowBlur=5,!Q.scan){if(n.inF){e.beginPath();for(let t of[-1,1])for(let n of[-1,1])e.moveTo(a+t*40,o+n*22),e.lineTo(a+t*40,o+n*40),e.lineTo(a+t*22,o+n*40);e.stroke()}else{let t=n.p.front?Math.atan2(n.p.x*y2,n.p.y):Math.atan2(-n.p.x*y2,-n.p.y);e.save(),e.translate(576,400),e.rotate(t),e.beginPath(),e.moveTo(-20,-222),e.lineTo(0,-246),e.lineTo(20,-222),e.stroke(),e.restore()}}e.shadowBlur=0,i(bE.lost&&Q.off>60&&q.guide&&!Q.scan?`TURN BACK ${Q.sel+1}`:vE(n.say),576,74,46,`center`),i(String(Q.left),66,74,40),Q.ir&&Q.long&&i(`IR`,1086,74,40,`right`),Q.scan||(bE.update(t),bE.draw(e,i)),gE(e,r,800,i)}var bE=q.run1=new fg(q),xE=e=>{let t=Q.sel===e;Q.slew(e),bE.want(e,t)&&J.ap&&bE.left>420&&q.guide&&rC(`Camera off <kbd>C</kbd>, then time compression <kbd>&gt;</kbd>`,8)},SE=q.mfd=new lm(q,{g:q,f:J,nav:$,secret:Y,sam:iS,jets:aS,stores:hS,recon:Q,alert:fS,link:cE,land:cS,fuelKm:()=>q.kmPct?J.fuel*q.kmPct:0}),CE=new ii,wE=new I,TE=new en,EE=new I,eD=q.LIE=[.29,.44,.29,.9];function tD(e){return CE.copy(e.matrixWorld).invert().multiply(Z.ov.matrixWorld).decompose(wE,TE,EE),wE.add(dD.set(0,-.012,.385).applyQuaternion(TE)),Math.max(40,2*Math.atan(.5/(aD/oD))/uf)}var nD={l:performance.now()},rD=new Uint8Array(4),iD=0,aD=0,oD=0,sD=Math.min(devicePixelRatio,1.75),cD=0;function lD(){aD=innerWidth,oD=innerHeight;let e=Math.min(sD,Math.sqrt(29e5/(aD*oD)));eS.setPixelRatio(e),eS.setSize(aD,oD,!1),nS.composer.setPixelRatio(e),nS.composer.setSize(aD,oD),q.cam.aspect=aD/oD,q.cam.updateProjectionMatrix(),nS.u.uAsp.value=aD/oD}addEventListener(`resize`,lD);var uD=x9(-.52,.62,.59),dD=x9(0,0,0),fD=new en,pD=new ut,mD=null,hD=()=>{(mD??=q.brief=new xx(q,eS,X)).preload(),dC(0,.8),mD.start(e=>{if(dC(1,.01),rT(+!!e),q.then=()=>setTimeout(()=>iT(e),q.ready?250:60),bD(),q.ready)return q.then();setTimeout(()=>{q.ready||(rT(0),CD())},e?3e3:900)})},gD=null,_D=-1,vD=0,yD=null,bD=()=>{let e=gD;gD=null,e?.(),mD.on||yD?.()},xD=()=>{!gD||mD.t>.4||(_D!==mD.i&&(_D=mD.i,vD=0),vD++<2&&bD())},SD=e=>(nO(`build`,e),mD?.on?new Promise(e=>gD=e):m(120)),CD=()=>T9?.plan.wait(()=>eO.build),wD=null;function TD(){if(!(!tS.done&&(q.kam||sw()&&J.alt>1900)))return wD&&=(wD.remove(),null),!1;wD||(wD=document.createElement(`div`),wD.id=`hold`,document.body.append(wD));let e=Math.round(eO.net*100);return wD.textContent=iO?q.guide?`Loading failed. Reload the page to try again.`:`СБОЙ ЗАГРУЗКИ. ОБНОВИТЕ СТРАНИЦУ`:q.guide?`Loading the ground ${e}%`:`ЗАГРУЗКА КАРТЫ ${e}%`,!0}function ED(e){if(e||requestAnimationFrame(()=>ED()),q.held&&!e)return;let t=performance.now(),n=e||Math.min(.05,(t-nD.l)/1e3),r=t-nD.l;nD.l=t,!e&&r>30&&r<200?cD++:cD=Math.max(0,cD-.5),cD>90&&sD>Math.min(1.25,devicePixelRatio)&&(cD=0,iD>13&&(sD=Math.max(Math.min(1.25,devicePixelRatio),sD*.85),lD())),(q.paused||b9(`#help`).style.display===`flex`||TD())&&(n=0),q.t+=n;let i=q.t;if(mD?.on){mD.frame(n),mD.on&&(rT(mD.spot),xD());return}if(!q.ready)return;i>tC&&(b9(`#msg`).style.opacity=0),i>nC&&(b9(`#sub`).style.opacity=0),i>(q.capT||0)&&(b9(`#keys`).style.opacity=0),(q.phase===`walk`||q.phase===`intro`||q.phase===`fit`)&&mT(),q.demo?.update(n),q.stand?.update();let a={pitch:0,roll:0},o=sw();if(o&&!q.dead){a.pitch=(mC.KeyS||mC.ArrowDown?1:0)-(mC.KeyW||mC.ArrowUp?1:0),a.roll=(mC.KeyD||mC.ArrowRight?1:0)-(mC.KeyA||mC.ArrowLeft?1:0),J.run&&!J.form&&(J.thr=S9(J.thr+(+!!mC.KeyR-!!mC.KeyF)*n*.45,0,1)),J.ap&&(a.pitch||a.roll)&&(J.ap=!1,J.gamCmd=J.gam,q.warp=1),sS.update(n,a),Y.update(n),cS.hard(n),cS.airbrake(n),dS.update(n,q.sim||0),rS.pre(n,!0),bE.on&&bE.update(i);let e=q.sim=n*q.warp*rS.rate*fE(),t=Math.max(1,Math.ceil(e/.06));for(let n=0;n<t&&e>0;n++)J.step(e/t,a,bE.way()??$.route[$.idx]);vT(e),pS.update(e),$.track(J),fw()&&$.draw(J,i),$.fresh&&($.fresh=!1,SS.fresh=!0),(q.down===`zin`||q.down===`zout`)&&(q.page===2&&!q.pip||fw()?SE.zoom((q.down===`zin`?1:-1)*n*1.4):Q.zoom((q.down===`zin`?-1:1)*n*.8))}if((!o||q.dead)&&(q.sim=0,rS.pre(n,!1)),o&&!q.dead){let e=J.stage;q.stage0!==void 0&&e!==q.stage0&&!J.ground&&!rS.cut&&(q.audio.hydraulics(e>q.stage0),q.shake=Math.max(q.shake||0,.7)),q.stage0=e,i>(q.nk||0)&&(q.kf&&q.kf[0]-J.fuel>.02&&(q.kmPct=(J.flown-q.kf[1])/(q.kf[0]-J.fuel)),q.kf=[J.fuel,J.flown],q.nk=i+4)}let s=o&&!J.ground&&(J.alt>2150||q.away())&&!q.kam,c=s||!!q.kam;tS.home=!!q.kam,c!==(tS.mode===`high`)&&(tS.setMode(c?`high`:`ground`),_S.castShadow=c,gS.group.visible=!c,q.near.fog=c?null:q.fog,q.near.environment=c?bS:yS);let l=q.view===`fly`&&c&&rS.fly?.at;tS.below=!!l,tS.deep=s&&q.away(),c&&tS.done&&q.away()&&Ch.load(`./`+cf.dir),l?tS.setPos(l.lat,l.lon,.002,q.now()):tS.setPos(J.lat,J.lon,Math.max(0,J.alt/1e3),q.now()),uS.update();let u=G(J,W);c&&!tS.moteState?tS.splat():q.phase===`title`&&tS.moteState===`on`&&tS.closeSplats(),c&&u<2600&&!tS.shaded&&(tS.shaded=!0,tS.shade()),tS.u.uTime.value=i,tS.u.uAlt.value=S9(J.alt/2200,0,1),tS.u.uFlash.value=Math.max(0,Math.sin(i*.37)*Math.sin(i*7.3)-.82)*4,q.phase===`walk`&&!q.kam&&!Y.passed&&!Y.sat&&i>(q.walkAt??=i)+3.5&&(Y.begin(),rC(`<kbd>Enter</kbd> skip`,9)),Y.pass(n);let d=c?1:Y.dim,f=X.group,p=q.sus??=new ne;p.update(o&&!q.dead?q.sim:n,J,4,q.shake),(J.torn||J.belly)&&(p.y=p.pitch=p.roll=0),f.position.set(s?0:J.x,s?0:J.alt+p.y,s?0:J.z),f.quaternion.setFromEuler(pD.set(J.pitch+p.pitch,-J.hdg,p.roll-J.roll,`YXZ`)),q.shake=Math.max(0,(q.shake||0)-n*.8),X.update(n,i,{sus:p,thr:J.thr*(1-rS.cut),kick:rS.kick,boron:J.boost===1,film:J.film,mode:J.mode,spool:J.spool2>.1?(J.spool+J.spool2)/2:J.spool*.5,heat:J.heat,gear:J.gear,stage:Y.lost?2:J.stage,shape:J.glass&&!Y.lost?ie:void 0,canopy:q.canopy??1,wheel:J.ground?J.v:J.v*.2,lamp:J.spool>.5&&J.gear>.5,pitch:o?a.pitch:0,roll:o?a.roll:0,bank:J.roll,att:J.pitch,ground:!o||J.ground,speed:J.v,M:J.M,brk:J.ground?cS.on&&cS.air&&J.v>14?1:0:J.brk,scorch:C9(700,2250,J.maxT)});{let e=C9(.12,.9,cS.heat||0),t=1/Math.max(.5,q.exp||1);X.discM.color.setRGB(1.25*e*t,.26*e*e*t,.025*e*e*e*t),X.discM.opacity=1;for(let t of X.discs)t.visible=e>.01}oS.pose(f.position,q.cam,i);{let e=o&&!fw()&&(sS.on||oS.on);q.lo!==e&&document.body.classList.toggle(`low`,q.lo=e)}let m=tS.sunColor(Math.max(J.alt/1e3,.1)),h=c&&tS.sunLocal.y<-.12&&tS.moonK>0;h&&m.setRGB(.55,.72,1).multiplyScalar((q.kam?.033:.048)*tS.moonK),_S.color.copy(m),_S.intensity=c?5*(q.view===`cockpit`?1-(X.shield??0)**2:1):1-d,!c&&d<1&&_S.color.setRGB(.34,.46,.7).multiplyScalar(.24),(q.dumpL??=new V).copy(_S.color).multiplyScalar(c?.75:.3).addScalar(c?.012:.02),ES?.update(q.paused?0:q.sim,q.dumpL);let g=q.view===`cockpit`,_=g?1.7:24,v=_S.shadow.camera;_S.target.position.copy(g?dD.copy(N).applyQuaternion(f.quaternion).add(f.position):f.position),_S.position.copy(h?tS.moonLocal:c?tS.sunLocal:uD).multiplyScalar(60).add(_S.target.position),v.right!==_&&(v.left=v.bottom=-_,v.right=v.top=_,v.updateProjectionMatrix(),_S.shadow.normalBias=g?.003:.05);let y=C9(-.18,.15,tS.sunLocal.y);q.shadows=!c||y>0||h,eS.shadowMap.autoUpdate=q.shadows;let b=o&&!J.ground&&!q.away()?C9(15,600,Math.abs(J.alt-2150)):1,x=g?1-.965*(X.shield??0)**2:1;vS.intensity=(c?(.022+y*.98)*b*x:0)+rS.cab*(g?.9:2.2)+(q.kam?g?-.022:.012+.5*y:0);{let e=c||q.view===`cockpit`?0:1-C9(20,60,Math.hypot(J.x,J.z));X.env(e>0?xS:null,(.3+.15*e)*(.05+.95*d))}if(q.near.environmentIntensity=(c?.03+y*1.07:g?.02+.02*Math.min(1,Z.pw):.048+.152*d)*b*x,!c&&!q.kam){let e=d<.04;q.near.environment=e?bS:yS,e&&!g&&(q.near.environmentIntensity=.017)}let S=q.cam,C=60;if(q.seq){let e=q.seq,t=e.shots[e.i];e.t+=n;let r=Math.min(1,e.t/t.d);C=typeof t.fov==`function`?t.fov(r):t.fov,t.cam(r*r*(3-2*r)*.5+r*.5,e.t),S.position.y+=Math.sin(i*1.7)*.012,S.rotateZ(Math.sin(i*.9)*.0025),(e.skip||e.t>=t.d)&&Ew()}else if(q.phase===`title`){let e=Math.sin(i*.05);ww(x9(14.4+e*2.6,1.5+e*.15,-29+e*1.2),x9(3.4+e*.5,5.2,-6)),C=40}else if(q.phase===`walk`||q.phase===`out`){let e=mC.ShiftLeft?4.6:2.3,t=(mC.KeyD||mC.ArrowRight?1:0)-(mC.KeyA||mC.ArrowLeft?1:0),r=(mC.KeyS||mC.ArrowDown?1:0)-(mC.KeyW||mC.ArrowUp?1:0),a=Math.hypot(t,r)||1,o=Math.sin(yC.yaw),s=Math.cos(yC.yaw),c=1-Math.exp(-n*7),l=(t||r)&&!Y.glass?.busy?e/a:0;yC.vx+=((t*s+r*o)*l-yC.vx)*c,yC.vz+=((-t*o+r*s)*l-yC.vz)*c;let u=Math.hypot(yC.vx,yC.vz),d=Math.min(1,u/2.3),f=yC.bob;yC.x=S9(yC.x+yC.vx*n,-60,80),yC.z=S9(yC.z+yC.vz*n,-50,60),q.phase===`walk`&&gS.shove?.(yC),yC.bob+=u*n/(u>3?1.02:.76),u>.4&&Math.floor(f)!==Math.floor(yC.bob)&&q.audio.step();let p=yC.bob*Math.PI,m=-Math.cos(p*2)*.021*d+Math.sin(i*1.4)*.004,h=Math.sin(p)*.022*d;S.position.set(yC.x+s*h,1.71+m,yC.z-o*h),S.rotation.set(yC.pitch+Math.cos(p*2+.6)*.0028*d,yC.yaw-h*.12,-h*.16,`YXZ`),C=64,Y.sat&&q.phase===`walk`&&(C=Y.glass.look(S,yC,n,Y.sat.t,C)),q.phase===`out`?cS.walking():Cw()&&(Y.passed?q.stand.ready()&&lT():i>(q.wt||0)&&(q.wt=i+6,rC(Y.sat?`Wait for the satellite to pass &nbsp; <kbd>Enter</kbd> skip`:``,4)))}else if(q.view===`oper`)oS.on?C=oS.shoot(S):lw(`cockpit`);else if(q.view===`cockpit`){let e=q.guide&&!vC&&!ow.on&&sS.look(),t=(J.ground?J.v*3e-5:0)+q.shake*.006+(q.cloud||0)*.002+rS.vib*7e-4,r=1/Math.sqrt(ow.k);if(vC&&(sS.free=i+4),e){let t=1-Math.exp(-n*2.4);gC.x+=(e[0]-gC.x)*t,gC.y+=(e[1]-gC.y)*t}else!vC&&q.guide&&!ow.on&&(gC.x*=1-n*(sS.on?.1:.6),gC.y*=1-n*(sS.on?.1:.6));yT.update(q.sim?n:0,J,!J.ground||J.v>1);let a=yT.ph*43,o=yT.ph*37,s=q.lie=J.ground?0:X.low;if(_T(),S.position.copy(N).add(dD.set(0,X.rise,X.run)).add(dD.set(0,.15*cS.look-eD[0]*s,-.1*cS.look+eD[1]*s).applyQuaternion(hT)).add(dD.set(Math.sin(o)*Math.sin(o*.305)*t*.5*r+yT.x*r,Math.sin(a+1)*Math.sin(a*.179)*t*.8*r+yT.y*r,yT.z*r+rS.punch*.05-.045*(cS.dive||0)-.055*(cS.slow||0))).applyMatrix4(f.matrix.compose(f.position,f.quaternion,f.scale)),S.quaternion.copy(f.quaternion).multiply(hT).multiply(fD.setFromEuler(pD.set(gC.y-.3+.04*cS.look+eD[2]*s-Math.min(0,yT.y)*3,gC.x,0,`YXZ`))),C=64+rS.fov(),q.lean=S9((q.lean||0)+(q.focus?n:-n)*1.9,0,1),q.lean>0){let e=C9(0,1,q.lean),t=tD(f);S.position.lerp(wE.applyMatrix4(f.matrix),e),S.quaternion.slerp(fD.copy(f.quaternion).multiply(TE),e),C+=(t-C)*e}C=ow.apply(n,S,C),ow.sharpen(i,Z.group,eS.getPixelRatio())}else if(q.view===`sam`)C=iS.shoot(S,f.position);else if(q.view===`fly`)C=rS.shoot(S,f.position,n,q.sim);else if(q.view===`chase`){let e=q.shake*.3+(q.cloud||0)*.15+J.thr*J.spool*(J.ground?.03:.012)+rS.vib*.05,t=S9(_C.e,J.ground?0:-.5,1.4),n=_C.a-J.hdg,r=x9(Math.sin(n)*Math.cos(t),Math.sin(t),Math.cos(n)*Math.cos(t)).multiplyScalar(_C.d);S.position.copy(f.position).add(r),S.position.y=Math.max(S.position.y,s?-1e9:.8),J.ground&&!q.kam&&f.position.z>-45&&(S.position.x=S9(S.position.x,-23,23),S.position.y=Math.min(S.position.y,9-Math.abs(S.position.x)*.12),S.position.z=S9(S.position.z,-90,25)),S.position.x+=(Math.random()-.5)*e,S.position.y+=(Math.random()-.5)*e,S.up.set(0,1,0),S.lookAt(f.position),C=48+rS.fov()}if(q.free){let e=q.free;ww(x9(...e[0]).add(f.position),x9(...e[1]).add(f.position)),C=e[2]??40}q.lk&&(gC={x:q.lk[0],y:q.lk[1]}),S.fov!==C&&(S.fov=C,S.updateProjectionMatrix());let w=q.view===`cockpit`;rS.post(n,q.sim,o&&!q.dead,w,c),X.can.tub.visible=!w&&!q.seatPov,X.visor.material.color.setRGB(.01,.005,.002),Z.outside(!w&&!q.seatPov),Z.slide(X.slide),Z.recline(w&&q.lie||0,eD,!w&&o),Z.glance(q.sim||0,w&&q.lie>.985&&!J.ground&&J.T<J.limit-40),w&&q.lie>.14!=!!q.lay&&(q.lay=!q.lay,!q.norender&&i>1&&q.audio.hydraulics(!0),q.lay&&lC(`mfd`)&&q.msg(`Main screen: camera, systems, map <kbd>Tab</kbd>`,7));{let e=!s&&X.cfg[0]>.98;Z.group.visible=w||q.phase===`board`||q.phase===`unboard`&&(X.canopyT>.01||!!q.seatPov)||q.phase===`out`,X.split.cabin(Z.group,Z.group.visible&&!Z.out),X.den.visible=X.denSeat.visible=e&&!Z.group.visible,Z.win.liner.visible=Z.win.panes.visible=w||!!q.seatPov,X.bow.visible=!w&&!q.seatPov&&Z.group.visible,X.visor.material.opacity=e?.6:1}X.sheath.visible&&=!w,X.cover.visible=gS.kit.visible&&!q.kam,S.updateMatrixWorld(!0),Z.clip&&(Z.clip=0,o&&!q.dead&&!q.norender&&q.audio.click?.()),X.latch&&(X.latch=0,o&&!q.dead&&!q.norender&&(q.audio.clunk(),q.shake=Math.max(q.shake||0,.35)));let T=w&&sw()?aw():null;if(Z.update(n,i,{need:q.guide?T:null,hover:q.guide?q.hover:null,down:q.down,warp:q.warp,power:q.power??0,on:sS.set,gyro:sS.gyro,cold:sS.on,test:i<sS.test,radar:!!q.radar||iS.on,cam:uw(),sp:a.pitch,sr:a.roll,draw:oE,strip:sS.on?(e,t)=>sS.strip(e,t):oS.on?(e,t)=>oS.strip(e,t):cS.on?(e,t)=>cS.strip(e,t):dE,chute:cS.chute.state!==`in`,airb:!!q.ab||cS.on&&cS.air&&!J.ground,satp:!!q.satp&&!iS.on,plane:X,day:y,rise:X.rise,run:X.run,tilt:X.tilt,shield:X.shield,red:rS.cut+rS.kick*.8*(J.mode===2)+(iS.on&&iS.t<28?.35+.3*Math.sin(i*9):0),bugs:{mach:J.mode<2?[2.7,5.35][J.mode]:J.hi&&!J.back?20:10,alt:o&&!J.ground&&!q.kam?aE():null}},J),w&&Z.shut.hit&&q.audio.slat(Z.shut.hit),!c){if(gS.player=q.phase===`walk`,gS.venting=!J.run&&o||!o,sS.on&&sS.set.chill&&sS.k<8&&Math.random()<.7){let e=Math.random()<.5?-1:1;gS.vapor.emit(e*(1.2+Math.random()),5,-4-Math.random()*2,e*1.4,.5,-.4,2.6+Math.random(),.3,.3,2.6)}if(gS.update(n,i,S,oD/(2*Math.tan(S.fov*Math.PI/360))*eS.getPixelRatio()),o&&J.thr*J.spool>.3&&J.alt<25&&Math.random()<.8)for(let e of[-1,1])gS.kick.emit(J.x+e*1.5+(Math.random()-.5)*4,.6,J.z+26,(Math.random()-.5)*9,1.4,16+Math.random()*14,3,.5,3,16)}if(q.kam&&(cS.frame(n,i,S,oD/(2*Math.tan(S.fov*Math.PI/360))*eS.getPixelRatio()),q.near.fog=cS.fog),q.cloud=q.kam||o&&J.alt<3700&&q.away()?0:o?c?1-C9(2950,3650,J.alt):C9(1250,1950,J.alt):0,nS.u.uCloud.value=w?0:q.cloud*.28,nS.u.uCloudCol.value.setRGB(.016,.018,.022).multiplyScalar(1+rS.cab*6),rS.storm(n,q.sim,S,f,o&&!q.dead,c,w),iS.update(n*rS.rate*fE(),f.position,S,y),mS.update(q.paused?0:q.sim||0,f.position),aS.update(q.paused?0:q.sim,f.position,S,y),hS.update(q.paused?0:q.sim||0,f.position,S),q.fog.density=42e-5+.0016*C9(700,1700,J.alt),q.pip&&!c&&(q.pip=!1,q.focus===`sight`&&dw(null)),pS.on)!q.norender&&(q.pn=(q.pn||0)+1)%3==0&&pS.live(eS,tS,i);else if(q.pip){let e=fE();Q.update(n*e,i,{servo:.8/e,dx:hC.dx,dy:hC.dy,vh:((mC.KeyE||q.down===`ve`?1:0)-(mC.KeyQ||q.down===`vq`?1:0))/e}),!q.norender&&(q.pn=(q.pn||0)+1)%(q.focus===`sight`?2:3)==0&&Q.live(eS,tS,i,(q.exp||1)*1.25)}hC.dx=hC.dy=0;{let e=w&&o,t=.85/Math.max(.3,q.exp||1),r=T,a=q.paused?`Paused <kbd>P</kbd>`:``;document.body.classList.toggle(`cab`,e),document.body.classList.toggle(`lean`,e&&!!q.focus);{let t=e&&fw();t!==!!q.pl&&(q.pl=t,Z.page(t?3:q.page),SE.next=0)}Z.ov.visible=!!q.pip&&!q.pl,q.pip&&i!==q.ovT&&(q.focus===`sight`||i>(q.ovN||0))&&!q.norender&&(q.ovT=i,q.ovN=i+.15,yE(Z.oc.getContext(`2d`),i),Z.ot.needsUpdate=!0),Z.ov.material.color.setScalar(t),q.pip&&!q.pl&&(Z.ov.visible=!1,Z.tv.uniforms.ov.value=Z.ot,Z.tv.uniforms.uL.value=t),e&&(q.grab!==`aim`&&(q.ax=(q.ax||0)*.8,q.ay=(q.ay||0)*.8),Z.keys({page:q.pl?2:q.page,sel:Q.sel,best:e=>Q.best[mf[e].id],need:q.pip&&q.guide&&!pS.on?pE().need:null,blink:i%.8<.5,on:!!q.pip,lit:t,down:q.down,hover:q.guide?q.hover:null,ax:q.ax,ay:q.ay},n)),Z.mm.color.setScalar(t*((q.power??0)>.3||sS.on?1:.1)),Z.mp.visible=!!q.guide,e&&q.guide&&Z.led(a||(q.pl&&i>=tC?``:TC[q.hover]??(i<tC?q.msgS:i<(q.capT||0)?q.capS:iS.on?iS.fooled?`The missile is following the decoy`:hS.kind===`decoy`&&iS.t<18?`MISSILE. Let the decoy go <kbd>Y</kbd>`:hS.kind===`gas`&&J.gas>0&&!J.jets?`MISSILE. Thrusters on <kbd>Y</kbd>`:iS.jet?`MISSILE. Roll the other way <kbd>A</kbd><kbd>D</kbd>`:`MISSILE. Turn hard, keep your speed`:aS.near?`Fighters below. Be ready to roll`:lS.blind?`Jamming. Radar blind for ${Math.ceil(lS.t)} s`:q.radar&&q.radar.known&&lS.ready?`Radar sees you. Blind it <kbd>Q</kbd>`:lS.now?`Locating a radar from its echo: ${Math.floor(100*lS.now.fix)}%`:q.radar&&!fS.on?`Radar sees you. Identified in ${iE(fS.left)}`:q.radar&&!hf.hi?q.radar.known?`Enemy radar, ${Math.round(G(J,q.radar))} km. Leave the circle`:`Enemy radar, not on the chart`:J.out?J.lights?`Engines out. Relight <kbd>E</kbd>`:`No igniters left. Glide`:cS.on?cS.hint:cS.down?`Slowing down for the landing strip`:EC[r]??(q.phase===`takeoff`&&J.ground?J.v*3.6>320?`Pull up <kbd>S</kbd>`:`Hold straight <kbd>A</kbd><kbd>D</kbd> Lift off at 330 km/h`:q.phase===`egress`?`Speed up time <kbd>></kbd>`:oS.on?oS.state===`contact`?`Hold still while the tanks fill`:J.ap?`The autopilot is flying to the tanker`:`Fly the probe into the basket, or autopilot <kbd>H</kbd>`:J.light&&J.mode===2&&J.boost!==1&&!J.film&&J.cool>14&&q.phase===`cruise`?`Coolant on, to fly faster <kbd>Y</kbd>`:uw()?`Lean in to the camera <kbd>Z</kbd>`:[`climb`,`cruise`].includes(q.phase)&&J.mode<2&&J.ap?`Climbing. Next engine at Mach ${[2.7,5.35][J.mode]}`:sS.on?`Wait for the ground crew`:`<kbd>K</kbd> all controls`))));let s=!$.locked&&$.sheet<2;SS.update(e&&fw(),{sheet:$.sheet,lines:q.guide&&!$.locked&&$.sheet<2?[[Y.opened?mw()?`Now press FLY THIS ROUTE`:`Press STRAIGHT TO TARGET`:`Open the sealed packet first`,`#9b1c1c`],...$.lines]:$.lines,need:!q.guide||$.locked||!Y.opened||$.sheet>1?null:mw()?`fly`:`direct`,t:i,can:{1:Y.opened,direct:!$.locked&&Y.opened,undo:s&&$.route.length>$.idx,fly:mw(),home:!!_w()}},q.hover,q.down)}if(tS.sync(S,oD),Z.tv.uniforms.t.value=q.pip?Q.pip.texture:Z.tvRT.texture,Z.tv.uniforms.uRaw.value=+!!q.pip,Z.tv.uniforms.uA.value=pS.on||Q.lm.uniforms.ir.value?0:1,q.tvSplat=w&&c&&(q.focus===`sight`||!iS.on&&X.shield>(q.tvSplat?.6:.85)),w&&(q.page||q.pl)&&!q.norender&&((q.power??0)>.3||q.pl)&&SE.draw(Z.pc.getContext(`2d`),q.pl?3:q.page,i)&&(Z.pt.needsUpdate=!0),w&&!q.pip&&!q.page&&!q.norender&&(q.tvn=(q.tvn||0)+1)%3==0){let e=Z.tvCam,t=eS;e.position.set(0,-.35,-21.9).applyMatrix4(f.matrixWorld);let n=c?C9(.3,.9,X.shield):0;e.quaternion.copy(f.quaternion).multiply(fD.setFromEuler(pD.set(-.07-.4*n,0,0,`YXZ`)));let r=e.fov;iS.on?(e.position.set(0,-1.8,-12).applyMatrix4(f.matrixWorld),e.up.set(0,1,0),e.lookAt(iS.world),e.fov=S9(Math.atan(.5/iS.d)*114,4.5,50)):oS.on&&oS.range<5e3&&(e.position.set(.4,.5,-21.6).applyMatrix4(f.matrixWorld),e.up.set(0,1,0),oS.state!==`contact`&&e.lookAt(dD.copy(oS.b).applyMatrix4(oS.root.matrixWorld)),e.fov=S9(1500/Math.max(20,oS.range),6,46)),e.updateProjectionMatrix(),e.updateMatrixWorld(!0),tS.sync(e,440),q.tvSplat&&tS.drawSplats(tS.cam,960,660),t.shadowMap.autoUpdate=!1,t.setRenderTarget(Z.tvRT),t.autoClear=!1,t.clear(),t.render(tS.scene,tS.cam),tS.unsplat(),s?(iS.on||oS.on||aS.on)&&(t.clearDepth(),e.layers.set(4),t.render(q.near,e),e.layers.set(0)):(t.clearDepth(),t.render(q.near,e)),e.fov=r,t.setRenderTarget(null),t.shadowMap.autoUpdate=q.shadows;let i=Z.tv.uniforms;i.uE.value=(q.exp||4)*(.7+.6*y)*(1-.55*n*(1-y)),i.uLo.value=n*(.12+.16*y),i.uHi.value=1-.22*n*y,tS.sync(S,oD)}!c&&!q.norender&&S.position.y<90&&(q.mn=(q.mn||0)+1)%2&&gS.mirror.render(eS,tS,q.near,S,oD,[Z.group]);let E=q.kam?.92:.6,D=q.phase===`walk`&&!q.kam||!c?4.2:3,O=c?D+(E-D)*C9(-.16,.08,tS.sunLocal.y):D*(1+1.1*(1-d))*(q.phase===`walk`&&Y.sat?1+.45*(1-d):1);q.exp=q.exp?q.exp+(O-q.exp)*Math.min(1,n*1.5):O,q.flash=Math.max(0,(q.flash||0)-n*2),nS.u.uExp.value=q.exp*(1+q.flash*3),nS.u.uT.value=i%600,nS.u.uDark.value=c?1-C9(-.1,.1,tS.sunLocal.y):1,nS.bloom.strength=q.view===`cockpit`?0:q.kam?.16:.5,nS.bloom.enabled=q.view!==`cockpit`;let k=b9(`#tl`),A=q.guide&&o&&q.view===`chase`&&!q.dead?`M ${J.M.toFixed(1)}
${J.alt-4<1e3?Math.round(Math.max(0,J.alt-4))+` m`:(J.alt/1e3).toFixed(1)+` km`}${q.warp>1?`
×`+q.warp:``}`:``;k.textContent!==A&&(k.textContent=A),b9(`#hud`).classList.toggle(`fly`,o),q.audio.update(i,{ab:o&&!q.dead&&!J.ground?Math.min(1,J.brk)*(q.ab?1:.4):0,ground:s?J.over<1500&&J.over!==null?.5*(1-C9(200,1500,J.over)):0:1-C9(200,1500,J.alt),inside:w,spool:(J.spool+J.spool2)/2,air:!sS.on||!!sS.set.oxy,thr:J.ground?J.thr:J.unstart?.1:J.pow,buzz:o&&!q.dead?J.buzz:0,still:o&&!q.dead?wT():0,M:J.M,mode:J.mode,q:Math.min(J.q,14e4),cut:rS.cut,hush:rS.hush,cloud:q.cloud,power:q.power??1,roll:o&&J.ground?J.v:0,gear:o&&!J.ground?J.gear:void 0,flow:oS.on?oS.flow:0,phase:q.phase,vol:q.view===`fly`?rS.vol??0:s&&!w?.45:1,music:q.outro?0:q.view===`fly`?.3:q.phase===`title`?.85:o?c?.9:sS.on?.5:.6:.65,mood:o?iS.on?`missile`:sS.on||Y.lost?`base`:aS.near||q.focus===`sight`||q.radar&&(!hf.hi||!fS.on)?`hunted`:J.up?`high`:q.phase===`egress`||cS.on?`home`:J.mode<2||J.M<7?`climb`:`cruise`:q.phase===`end`||q.phase===`unboard`||q.phase===`out`?`home`:`base`,tension:q.focus===`sight`?1:q.radar?.8:0}),eS.info.reset();let j=performance.now();if(q.norender||nS.composer.render(n),cD>80){let e=eS.getContext();e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,rD),iD=performance.now()-j}}q.frame=ED,q.K=mC,q.focusOff=()=>dw(null),q.lean2=()=>dw(`sight`),Object.assign(q,{run:Tw,lookAt:ww,cockpitCam:function(e,t){let n=X.group;q.cam.position.copy(N).add(x9(0,X.rise,X.run)).applyMatrix4(n.matrix.compose(n.position,n.quaternion,n.scale)),q.cam.quaternion.copy(n.quaternion).multiply(_T()).multiply(fD.setFromEuler(pD.set(t,e,0,`YXZ`)))},walk:yC,cine:uC}),q.logfix??=()=>{},q.board=lT,q.intro=iT,q.mapOpen=pw,pw.is=fw,w9.has(`dbg`)&&h(()=>import(`./devsheet-B9NmQFXJ.js`).then(e=>e.install(q)),[],import.meta.url),q.setView=lw,q.press=bw;var eO={build:0,net:0},tO=(e=eO.build)=>.03+.97*e,nO=(e,t)=>{eO[e]=t,e===`build`&&f(tO())},rO=async(e,t=e)=>{if(T9)return SD(e);nO(`build`,e),t>e&&u(Math.max(+b9(`#load`).dataset.p,tO(t)),5),await m()},iO=!1,aO=e=>{iO=!0,console.error(e),d()};function oO(e){if(e===`sealed`){oO(`cruise`),Y.sealed();return}if(dC(0,.01),b9(`#title`).style.display=`none`,q.phase=`walk`,q.view=`walk`,e===`walk`)return;if(e===`intro`)return iT();if(e===`brief`)return hD();if(e===`board`)return lT();if(gS.kit.visible=!1,gS.fold(1),gS.drive(18),q.canopy=0,X.canopyT=0,lw(`cockpit`),q.phase=`cockpit`,Y.clear(),gS.clearStand(),e===`cockpit`)return gS.attend(),sS.begin();if(sS.skip(),e===`roll`)return Object.assign(J,{run:1,run2:1,spool:1,spool2:1}),q.clear();Object.assign(J,{run:1,run2:1,spool:1,spool2:1,thr:1,brake:!1,ground:!1,gear:0,ker:60}),oS.done=![`air`,`tanker`,`contact`].includes(e),oS.done&&e!==`climb`&&Y.given(),X.gearT=0,[`vr`,`m3`,`m5`,`m10`].forEach(lC),q.phase=`cruise`;let t=(t,n,r,i,a)=>Object.assign(J,{lat:t,lon:n,alt:35e3,v:3010,mode:2,T:2300,M:10,ap:!0,time:i,fuel:a,gam:0,gamCmd:0,pitch:.01,hdg:tp({lat:t,lon:n},r)},q.high&&e!==`home`?{alt:68e3,v:5900,M:20,T:2150,boost:2,bor:27,thr:0,fuel:a*.7}:{});if(e===`tanker`||e===`contact`){let t=e===`contact`;Object.assign(J,{alt:t?6994:5200,v:t?232:240,ker:17,ap:!0,z:-3e4}),q.phase=`cruise`,oS.begin(t?175:2600),t&&(oS.x-=60,oS.x-=15.35)}e===`air`&&(Object.assign(J,{ker:22,alt:600,v:190,gam:.15,gamCmd:.15,pitch:.2,z:-6e3}),q.phase=`climb`),e===`low`&&(hS.set(`low`),t(W.lat+1.9,W.lon,W,3e3,45),$.route=[{...W}],Object.assign(J,{alt:6200,v:1010,M:3.2,mode:1,T:420,sprint:!0,thr:.4,hdg:Math.PI}),Ch.load(`./`+cf.dir)),e===`cruise`&&t(74,63,{lat:89.9,lon:63},1500,70),e===`seattle`&&(t(W.lat+1.4,W.lon+.2,W,3e3,38),$.route=[{...W}]),e===`sam`&&(t(W.lat+4,W.lon-2.1,W,2950,40),$.route=[{...W}],iS.lock=.9),e===`lost`&&(t(W.lat+1,W.lon+1.1,W,3e3,38),setTimeout(()=>Y.wound(`missile`),1500)),e===`egress`&&(t(W.lat-.6,W.lon-.7,ff,3100,37),$.idx=0,vw()),e===`end`&&eE(),e===`coward`&&eE(ET,`lost`),e===`dead`&&eE(`No aircraft. No pilot. No flight.`,`self`),e===`shot`&&eE(`Shot down. You stayed in the radar too long.`,`missile`),e===`home`&&(J.back=!0,t(57,-178,ff,5e3,26),J.maxT=2350,$.idx=0,vw(),$.idx=1),[`land`,`final`,`stop`,`out`].includes(e)&&(J.maxT=2350,J.fuel=26,J.ker=14,J.time=5300,$.idx=0,vw(),cS.build(),cS.place(),e===`final`&&(Object.assign(J,{x:s3.x,z:s3.z0+2300,alt:182,gam:-.052,gamCmd:-.052,v:92,gear:1,hdg:0}),X.gearT=1),e===`out`&&(cS.on=!1,cS.unboard()))}(async function(){let e;tS.built=new Promise(t=>e=t),T9||(await rO(.02),await p(),b9(`#poster`).classList.add(`type`));let t=tS.load(e=>nO(`net`,e));t.catch(aO),T9||await rO(.05,.3),(X=q.plane=T9?.plane??new ue).group.add(rS.group),hS=q.stores=new x7(q,wS.kind),lD(),T9?.go===`film`?(await(mD=q.brief=new xx(q,eS,X)).ready(),hD(),ED(),requestAnimationFrame(()=>T9.plan.hide())):T9&&CD(),T9||await rO(.3,.5),gS=q.field=T9?.field??new ca,await rO(.5,.75);{let e=new dy(!0),t=0;for(;!e.parts.next().done;)T9&&await rO(.5+.03*++t);Z=q.cockpit=e}T9&&await rO(.7),Y.build(Z),TS(w9.get(`p`)===`high`),await rO(.75),X.nose.add(Z.group),SS=q.board3=new t2(Z,$.cv,SE,$,J),ES=q.dump=new b5(q),T9&&await rO(.77),q.stand=new s9(q),X.nose.add(Z.win.group);for(let e of[Z.group,Z.win.group])e.traverse(e=>{let t=e.material;e.isMesh&&!Array.isArray(t)&&!t.transparent&&!t.alphaTest&&t.visible&&t.colorWrite&&t.side!==1&&e.layers.enable(3)});q.near.add(X.group,gS.group,rS.sky),q.logfix=e=>{e.traverse(e=>{let t=e.material;if(!t?.isShaderMaterial||t.userData.log)return;t.userData.log=1;let n=t.vertexShader.lastIndexOf(`}`);t.vertexShader=`#include <common>
#include <logdepthbuf_pars_vertex>
`+t.vertexShader.slice(0,n)+`
#include <logdepthbuf_vertex>
}`,t.fragmentShader=`#include <logdepthbuf_pars_fragment>
`+t.fragmentShader.replace(/void main\(\)\s*\{/,`void main(){
#include <logdepthbuf_fragment>
`)})},q.logfix(q.near),q.fog=q.near.fog=new bt(ia,42e-5),_S=new be(`#fff`,0),vS=new an(`#0b1626`,`#7f98b8`,0),q.sun=_S,q.hemi=vS,_S.shadow.mapSize.setScalar(2048),_S.shadow.camera.near=20,_S.shadow.camera.far=100,_S.shadow.bias=-4e-4,_S.layers.enable(4),vS.layers.enable(4),q.near.add(_S,_S.target,vS),await rO(.8);let n=new wo(eS),r=e=>{let t=new Si;return e(t),n.fromScene(t,.035).texture},i=(e,t,n,r,i,a,o,s,c,l)=>{let u=new H(new gn(i,a,o),new Sn({color:new V(s,c,l),side:2}));u.position.set(t,n,r),e.add(u)};yS=r(e=>{e.background=new V(.01,.01,.012),i(e,0,-8,0,200,.1,200,.05,.034,.02),i(e,40,22,40,9,5,9,26,13,4.5),i(e,-40,22,-42,9,5,9,10,15,17),i(e,60,5,5,1,13,44,2.4,1.3,.5),i(e,-44,22,48,6,4,6,14,8,3),i(e,46,22,-50,6,4,6,14,8,3)}),bS=r(e=>{e.background=new V(.012,.02,.045),i(e,0,-10,0,300,.1,300,.34,.44,.6);for(let[t,n,r,a]of[[0,-80,200,1],[0,80,200,1],[80,0,1,200],[-80,0,1,200]])i(e,t,1,n,r,9,a,.6,.85,1.25)}),q.envH=bS,await rO(.85),q.near.environment=yS,gS.fuel.sound=e=>q.audio.play(e===`seat`?`clunk`:`relay`,{g:e===`seat`?.5:.6,out:!0,rate:e===`seat`?.9:.7,pan:.1});let a=new ei(8,8);tS.setMode(`ground`);let o=[],s=0;for(let e of[Z.group,X.group,gS.group,q.near])eS.setRenderTarget(a),o.push(eS.compileAsync(e,q.cam,q.near)),eS.setRenderTarget(null),T9&&await rO(.88+.025*++s);await Promise.all(o),mD?.on&&await new Promise(e=>yD=e),lD(),X.group.position.set(0,4,0),X.setGear(0),X.update(.001,0,{thr:0,mode:0,spool:0,heat:0,gear:1,stage:0,canopy:1,wheel:0}),Z.group.visible=!1,eS.setRenderTarget(a),eS.render(q.near,q.cam),eS.setRenderTarget(null),a.dispose(),eS.shadowMap.autoUpdate=!1,X.group.visible=!1,xS=n.fromScene(q.near,0,.1,900,{size:256,position:new I(0,2.6,0)}).texture,X.group.visible=!0,eS.shadowMap.autoUpdate=!0,tS.setMode(`ground`),await rO(1),e(),w9.has(`s`)&&await t,f(1),dC(0,.3),b9(`#title`).classList.add(`set`),setTimeout(()=>b9(`#poster`)?.remove(),3600);for(let e of[`click`,`keydown`])addEventListener(e,()=>{b9(`#title`).style.display===`none`&&q.audio.c?.state!==`running`&&q.audio.start()},!0);if(q.demo=new w5(q,{next:aw,max:Sw,board:hw,cam:pE,runway:s3}),q.ready=!0,!T9)return w9.has(`s`)&&oO(w9.get(`s`)),ED();if(T9.go===`film`)return T9.plan.close(),q.then?.();if(T9.plan.close(),dC(1,.01),ED(),T9.go===`ending`)return nE(!1,()=>location.reload());tT(),T9.go===`demo`&&q.demo.start()})().catch(e=>{b9(`#load`)?.classList.contains(`bad`)||aO(e),T9?.plan.fail()});export{tf as i,rh as n,ih as r,y9 as t};