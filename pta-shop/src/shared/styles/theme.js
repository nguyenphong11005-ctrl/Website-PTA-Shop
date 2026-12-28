import colors from "./theme.module.scss";

// Theme của Ant Design. Màu và font lấy từ _variables.scss, không gõ mã màu ở đây.
const commonToken = {
  colorPrimary: colors.primary,
  colorPrimaryHover: colors.primaryHover,
  colorPrimaryActive: colors.primaryHover,
  colorLink: colors.primary,
  colorLinkHover: colors.primaryHover,
  colorText: colors.text,
  colorTextHeading: colors.heading,
  colorBorder: colors.inputBorder,
  colorError: colors.error,
  colorErrorBg: colors.errorSoft,
  colorErrorBorder: colors.errorSoft,
  colorSuccess: colors.success,
  colorSuccessBg: colors.successSoft,
  colorSuccessBorder: colors.successSoft,
  colorWarningBg: colors.warningSoft,
  colorWarningBorder: colors.warningSoft,
  borderRadius: 8,
  borderRadiusLG: 12,
  fontFamily: colors.fontBody,
};

const commonAlert = { borderRadiusLG: 8 };

const commonButton = {
  primaryShadow: "none",
  dangerShadow: "none",
  defaultShadow: "none",
  defaultColor: colors.heading,
  fontWeight: 500,
  borderRadiusLG: 8,
  borderRadiusSM: 8,
};

const commonCheckbox = { colorBorder: colors.checkBorder, borderRadiusSM: 4 };
const commonRadio = { colorBorder: colors.checkBorder };
const clientInput = { borderRadius: 6 };

// controlHeight là chiều cao ô nhập, chiều cao nút đặt riêng trong Button
export const clientTheme = {
  token: {
    ...commonToken,
    colorBorderSecondary: colors.clientBorder,
    colorTextSecondary: colors.clientMuted,
    colorWarning: colors.clientWarning,
    colorInfo: colors.primary,
    colorInfoBg: colors.soft,
    colorInfoBorder: colors.soft,
    controlHeight: 48,
    controlHeightSM: 38,
    fontSize: 15,
  },
  components: {
    Alert: commonAlert,
    Button: {
      ...commonButton,
      controlHeight: 46,
      contentFontSizeSM: 13.5,
      defaultBorderColor: colors.clientButtonBorder,
      colorBgContainerDisabled: colors.clientButtonDisabled,
      colorBorderDisabled: colors.clientButtonDisabled,
      defaultBorderColorDisabled: colors.clientButtonDisabled,
      colorTextDisabled: colors.clientButtonDisabledText,
    },
    Checkbox: { ...commonCheckbox, controlInteractiveSize: 20 },
    Radio: { ...commonRadio, radioSize: 20 },
    Input: clientInput,
    InputNumber: clientInput,
    Select: clientInput,
    DatePicker: clientInput,
  },
};

export const adminTheme = {
  token: {
    ...commonToken,
    colorBorderSecondary: colors.adminBorder,
    colorTextSecondary: colors.adminMuted,
    colorWarning: colors.adminWarning,
    colorInfo: colors.adminInfo,
    colorInfoBg: colors.infoSoft,
    colorInfoBorder: colors.infoSoft,
    colorBgLayout: colors.adminBackground,
    controlHeight: 42,
    controlHeightSM: 34,
    fontSize: 14,
  },
  components: {
    Alert: commonAlert,
    Button: {
      ...commonButton,
      controlHeight: 40,
      contentFontSizeSM: 13,
      defaultBorderColor: colors.adminButtonBorder,
      colorBgContainerDisabled: colors.adminButtonDisabled,
      colorBorderDisabled: colors.adminButtonDisabled,
      defaultBorderColorDisabled: colors.adminButtonDisabled,
      colorTextDisabled: colors.adminButtonDisabledText,
    },
    Checkbox: { ...commonCheckbox, controlInteractiveSize: 18 },
    Radio: { ...commonRadio, radioSize: 18 },
    // Menu nằm trên thanh bên nền tối
    Menu: {
      itemBg: colors.adminSidebar,
      subMenuItemBg: colors.adminSidebar,
      popupBg: colors.adminSidebar,
      itemColor: colors.adminSidebarText,
      itemHoverColor: colors.adminSidebarText,
      itemHoverBg: colors.adminSidebarHover,
      itemActiveBg: colors.adminSidebarHover,
      itemSelectedBg: colors.white,
      itemSelectedColor: colors.heading,
      subMenuItemSelectedColor: colors.white,
      groupTitleColor: colors.adminSidebarGroup,
      groupTitleFontSize: 11.5,
      iconSize: 18,
      collapsedIconSize: 18,
      iconMarginInlineEnd: 11,
      itemHeight: 38,
      itemMarginBlock: 2,
      itemBorderRadius: 8,
      subMenuItemBorderRadius: 8,
      itemMarginInline: 12,
      activeBarBorderWidth: 0,
    },
    Switch: { colorPrimary: colors.success, colorPrimaryHover: colors.success },
  },
};

// Theme khu cửa hàng (/manager): giống adminTheme, khác màu thanh bên và thêm bảng, thẻ, tab
export const storeTheme = {
  ...adminTheme,
  token: { ...adminTheme.token, fontWeightStrong: 500 },
  components: {
    ...adminTheme.components,
    Menu: {
      ...adminTheme.components.Menu,
      itemBg: colors.adminSidebarStore,
      subMenuItemBg: colors.adminSidebarStore,
      popupBg: colors.adminSidebarStore,
      itemHoverBg: colors.adminSidebarStoreHover,
      itemActiveBg: colors.adminSidebarStoreHover,
    },
    Table: {
      headerBg: colors.adminTableHeader,
      headerColor: colors.adminMuted,
      headerSplitColor: "transparent",
      borderColor: colors.adminTableLine,
      cellPaddingBlock: 12,
      cellPaddingInline: 12,
    },
    Pagination: {
      itemActiveBg: colors.primary,
      itemActiveColor: colors.white,
      itemActiveColorHover: colors.white,
    },
    Card: { headerFontSize: 17, bodyPadding: 20, headerPadding: 20 },
    Tabs: { titleFontSize: 14, itemColor: colors.adminMuted, itemSelectedColor: colors.heading },
  },
};

// Màu chữ và biểu tượng của Alert theo từng loại
const getAlertConfig = (textColors) => ({
  styles: ({ props }) => {
    const color = textColors[props.type];
    return color ? { icon: { color }, title: { color }, description: { color } } : {};
  },
});

const alertTextColors = {
  success: colors.noteSuccessText,
  warning: colors.noteWarningText,
  error: colors.noteErrorText,
};

export const clientAlert = getAlertConfig({ ...alertTextColors, info: colors.text });
export const adminAlert = getAlertConfig({ ...alertTextColors, info: colors.adminNoteInfoText });
