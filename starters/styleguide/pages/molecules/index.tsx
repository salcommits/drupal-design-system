import Head from 'next/head'
import { Config } from '@measured/puck'

import { SectionTitle } from '@/components/section/section-title'
import { BodyM } from '@idx/design-system/base/atoms/typography/typography'

// Field data imports.
import { breadcrumbItemFields } from '@idx/puck-connector/config/base/molecules/breadcrumb-item/breadcumb-item'
import { breadcrumbCollectionFields } from '@idx/puck-connector/config/base/molecules/breadcrumb-collection/breadcumb-collection'

import initialData from '@/pages/molecules/index-data.json'
import { sectionFields } from '@/components/puck/section'
import { Preview } from '@/components/puck/preview'
import { logoFields } from '@idx/puck-connector/config/base/molecules/logo/logo'
import { carouselLinesFields } from '@idx/puck-connector/config/base/molecules/carousel-lines/carousel-lines'
import { categoryTagsFields } from '@idx/puck-connector/config/base/molecules/category-tags/category-tags'
import { carouselArrowsFields } from '@idx/puck-connector/config/base/molecules/carousel-arrows/carousel-arrows'
import { paginationNumbersFields } from '@idx/puck-connector/config/base/molecules/pagination-numbers/pagination-numbers'
import { standardButtonOptionsFields } from '@idx/puck-connector/config/base/molecules/buttons/standard-button-options'
import { componentSpecificVariantsFields } from '@idx/puck-connector/config/base/molecules/buttons/component-specific-variants'
import { buttonsFields } from '@idx/puck-connector/config/base/molecules/buttons/buttons'
import { footerNavigationItemFields } from '@idx/puck-connector/config/base/molecules/footer-navigation-item/footer-navigation-item'
import { footerNavigationFields } from '@idx/puck-connector/config/base/molecules/footer-navigation/footer-navigation'
import { copyrightFields } from '@idx/puck-connector/config/base/molecules/copyright/copyright'
import { socialLinkFields } from '@idx/puck-connector/config/base/molecules/social-link/social-link'
import { arrowButtonsFields } from '@/config/base/molecules/arrow-buttons/arrow-buttons'
import { footerSignpostFields } from '@/config/base/molecules/footer-signpost/footer-signpost'
import { bodyLinkFields } from '@/config/base/molecules/body-link/body-link'

// Create puck component config
const config: Config = {
  components: {
    Logo: logoFields,
    Section: sectionFields,
    Copyright: copyrightFields,
    FooterNavigationItem: footerNavigationItemFields,
    FooterNavigation: footerNavigationFields,
    SocialLink: socialLinkFields,
    FooterSignpost: footerSignpostFields,
    CarouselLines: carouselLinesFields,
    CategoryTags: categoryTagsFields,
    CarouselArrows: carouselArrowsFields,
    Buttons: buttonsFields,
    StandardButtonOptions: standardButtonOptionsFields,
    ComponentSpecificVariants: componentSpecificVariantsFields,
    PaginationNumbers: paginationNumbersFields,
    BreadcrumbItem: breadcrumbItemFields,
    BodyLink: bodyLinkFields,
    BreadcrumbCollection: breadcrumbCollectionFields,
    ArrowButtons: arrowButtonsFields,
  },
  root: {
    fields: {
      title: {
        type: 'custom',
        render: () => (
          <BodyM>Please select a component to change options</BodyM>
        ),
      },
    },
    render: ({ children, title, link }) => {
      return (
        <>
          <SectionTitle title={title} figmaLink={link} />
          {children}
        </>
      )
    },
  },
}

export default function MoleculesGlobalPage() {
  return (
    <>
      <Head>
        <title>Global Molecules | IDX Design System Preview</title>
        <meta
          name="description"
          content="The new IDX design system powered by boldness"
        />
      </Head>
      <Preview config={config} initialData={initialData} />
    </>
  )
}
